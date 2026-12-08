#!/usr/bin/env python3
"""Local web server for the NYC AI After Hours static site and Researcher Dashboard.

Serves:
  - /               Public static calendar from dist/
  - /dashboard      Researcher GUI and editorial review dashboard
  - /api/*          JSON API for planning, running the Claude Agent SDK researcher,
                    inspecting batches, and approving reviewed events into dist/events.json
"""

from __future__ import annotations

import importlib.util
import json
import mimetypes
import os
import re
import signal
import subprocess
import sys
import tempfile
import threading
import time
from collections import deque
from datetime import date, datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT / "dist"
DASHBOARD_DIR = ROOT / "dashboard"
RESEARCH_SCRIPT = ROOT / "research" / "research.py"
OUTPUT_DIR = ROOT / "research-output"
CATALOG_PATH = DIST_DIR / "events.json"

sys.path.insert(0, str(ROOT / "research"))
import research as researcher_mod  # noqa: E402

BEATS = researcher_mod.BEATS
BATCH_NAME_RE = re.compile(r"^[A-Za-z0-9._-]+\.json$")
VALID_REGISTRATION = {"open", "approval", "waitlist", "sold_out", "unconfirmed"}
VALID_PRICE = {"free", "paid", "unconfirmed"}
VALID_AGE = {"21+", "all_ages", "unconfirmed"}


def canonical_url(raw: str) -> str:
    parts = urlsplit(raw.strip())
    if parts.scheme != "https" or not parts.hostname or parts.username or parts.password:
        raise ValueError("URL must be a public https:// address")
    kept = [
        (k, v)
        for k, v in parse_qsl(parts.query, keep_blank_values=True)
        if not k.lower().startswith("utm_") and k.lower() not in {"fbclid", "gclid"}
    ]
    host = parts.netloc.lower()
    if host in {"lu.ma", "www.luma.com"}:
        host = "luma.com"
    return urlunsplit(("https", host, parts.path.rstrip("/"), urlencode(sorted(kept)), ""))


def atomic_write_json(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(
        mode="w", encoding="utf-8", dir=path.parent, prefix=".tmp-", delete=False
    ) as tmp:
        json.dump(payload, tmp, ensure_ascii=False, indent=2)
        tmp.write("\n")
        tmp_path = Path(tmp.name)
    tmp_path.replace(path)


def read_catalog() -> list[dict]:
    if not CATALOG_PATH.exists():
        return []
    data = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    return data if isinstance(data, list) else []


def safe_batch_path(filename: str) -> Path:
    if not BATCH_NAME_RE.match(filename):
        raise ValueError("Invalid batch filename")
    path = (OUTPUT_DIR / filename).resolve()
    if path.parent != OUTPUT_DIR.resolve() or not path.is_file():
        raise FileNotFoundError("Batch not found")
    return path


def build_cli_args(body: dict, *, plan_only: bool) -> list[str]:
    beats = body.get("beats") or list(BEATS.keys())
    if not isinstance(beats, list) or not beats:
        raise ValueError("Select at least one beat")
    for beat in beats:
        if beat not in BEATS:
            raise ValueError(f"Unknown beat: {beat}")

    def int_param(name: str, default: int, lo: int, hi: int) -> int:
        raw = body.get(name, default)
        try:
            val = int(raw)
        except (TypeError, ValueError) as exc:
            raise ValueError(f"{name} must be an integer") from exc
        if not lo <= val <= hi:
            raise ValueError(f"{name} must be between {lo} and {hi}")
        return val

    days = int_param("days", 90, 1, 366)
    slice_days = int_param("slice_days", 30, 1, 90)
    searches = int_param("searches", 5, 1, 20)
    pages = int_param("pages", 2, 1, 10)
    leads_per_cell = int_param("leads_per_cell", 20, 1, 100)
    concurrency = int_param("concurrency", 2, 1, 8)
    max_turns = int_param("max_turns", 32, 4, 100)
    timeout_seconds = int_param("timeout_seconds", 600, 30, 3600)

    try:
        budget = float(body.get("total_budget_usd", 12.0))
    except (TypeError, ValueError) as exc:
        raise ValueError("total_budget_usd must be a number") from exc
    if not 0 < budget <= 1000:
        raise ValueError("total_budget_usd must be between 0.01 and 1000")

    default_model = os.environ.get("ANTHROPIC_MODEL") or os.environ.get("CLAUDE_MODEL") or "sonnet"
    model = str(body.get("model") or default_model).strip()
    if not model or len(model) > 100 or not re.match(r"^[A-Za-z0-9._:/-]+$", model):
        raise ValueError("Invalid model identifier")

    prompt = str(body.get("prompt") or "").strip()
    if len(prompt) > 2000:
        raise ValueError("Custom prompt must be 2000 characters or fewer")

    cmd = [
        sys.executable,
        str(RESEARCH_SCRIPT),
        "--catalog",
        str(CATALOG_PATH),
        "--output",
        str(OUTPUT_DIR),
        "--days",
        str(days),
        "--slice-days",
        str(slice_days),
        "--searches",
        str(searches),
        "--pages",
        str(pages),
        "--leads-per-cell",
        str(leads_per_cell),
        "--concurrency",
        str(concurrency),
        "--max-turns",
        str(max_turns),
        "--timeout-seconds",
        str(timeout_seconds),
        "--total-budget-usd",
        f"{budget:.2f}",
        "--model",
        model,
    ]
    for beat in dict.fromkeys(beats):
        cmd.extend(["--beat", beat])
    if prompt:
        cmd.extend(["--prompt", prompt])
    if plan_only:
        cmd.append("--plan")
    else:
        cmd.append("--approve-cost")
    return cmd


class RunManager:
    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._proc: subprocess.Popen | None = None
        self._state = "idle"
        self._started_at: float | None = None
        self._finished_at: float | None = None
        self._exit_code: int | None = None
        self._command_summary: list[str] = []
        self._logs: deque[str] = deque(maxlen=400)
        self._latest_batch: str | None = None

    def snapshot(self) -> dict:
        with self._lock:
            now = time.time()
            elapsed = None
            if self._started_at is not None:
                end = self._finished_at if self._finished_at is not None else now
                elapsed = round(max(0.0, end - self._started_at), 1)
            return {
                "state": self._state,
                "started_at": datetime.fromtimestamp(self._started_at, tz=timezone.utc).isoformat()
                if self._started_at
                else None,
                "finished_at": datetime.fromtimestamp(self._finished_at, tz=timezone.utc).isoformat()
                if self._finished_at
                else None,
                "elapsed_seconds": elapsed,
                "exit_code": self._exit_code,
                "command_summary": self._command_summary,
                "latest_batch": self._latest_batch,
                "logs": list(self._logs),
            }

    def start(self, cmd: list[str]) -> dict:
        with self._lock:
            if self._proc is not None and self._proc.poll() is None:
                raise RuntimeError("A research run is already in progress.")
            OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
            before_files = set(OUTPUT_DIR.glob("*.json"))
            self._proc = subprocess.Popen(
                cmd,
                cwd=str(ROOT),
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                bufsize=1,
            )
            self._state = "running"
            self._started_at = time.time()
            self._finished_at = None
            self._exit_code = None
            self._latest_batch = None
            self._command_summary = [Path(cmd[0]).name, "research/research.py", *cmd[2:]]
            self._logs.clear()
            self._logs.append(f"Started research run at {datetime.now(timezone.utc).isoformat()}")

            thread = threading.Thread(
                target=self._watch, args=(self._proc, before_files), daemon=True
            )
            thread.start()
            return self.snapshot()

    def _watch(self, proc: subprocess.Popen, before_files: set[Path]) -> None:
        assert proc.stdout is not None
        for line in proc.stdout:
            with self._lock:
                self._logs.append(line.rstrip("\n"))
        code = proc.wait()
        after_files = set(OUTPUT_DIR.glob("*.json"))
        created = sorted(after_files - before_files, key=lambda p: p.stat().st_mtime, reverse=True)
        with self._lock:
            self._exit_code = code
            self._finished_at = time.time()
            if created:
                self._latest_batch = created[0].name
            if self._state != "stopped":
                self._state = "completed" if code == 0 else "failed"
            self._logs.append(f"Process exited with status {code}.")

    def stop(self) -> dict:
        with self._lock:
            if self._proc is None or self._proc.poll() is not None:
                return self.snapshot()
            self._state = "stopped"
            self._logs.append("Stop requested by editor; sending SIGTERM.")
            try:
                self._proc.send_signal(signal.SIGTERM)
            except ProcessLookupError:
                pass
            return self.snapshot()


RUNNER = RunManager()
CATALOG_LOCK = threading.Lock()


def list_batches() -> list[dict]:
    if not OUTPUT_DIR.exists():
        return []
    items = []
    for path in sorted(OUTPUT_DIR.glob("*.json"), key=lambda p: p.stat().st_mtime, reverse=True):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            continue
        candidates = data.get("candidates") if isinstance(data.get("candidates"), list) else []
        pending = sum(1 for c in candidates if c.get("review_status", "pending") == "pending")
        approved = sum(1 for c in candidates if c.get("review_status") == "approved")
        rejected = sum(1 for c in candidates if c.get("review_status") == "rejected")
        items.append(
            {
                "filename": path.name,
                "generated_at": data.get("generated_at", ""),
                "candidate_count": len(candidates),
                "pending_count": pending,
                "approved_count": approved,
                "rejected_count": rejected,
                "partial": bool(data.get("partial", False)),
                "known_cost_usd": data.get("known_cost_usd"),
                "beats": (data.get("plan") or {}).get("beats", []),
                "window": {
                    "from": (data.get("plan") or {}).get("from", ""),
                    "through": (data.get("plan") or {}).get("through", ""),
                },
            }
        )
    return items


def validate_event_payload(payload: dict) -> dict:
    if not isinstance(payload, dict):
        raise ValueError("Event payload must be a JSON object")

    def req_str(name: str) -> str:
        val = str(payload.get(name, "")).strip()
        if not val:
            raise ValueError(f"Field '{name}' is required")
        return val

    event_date = req_str("date")
    parsed_date = date.fromisoformat(event_date)
    if parsed_date.isoformat() != event_date:
        raise ValueError("date must be YYYY-MM-DD")

    end_date = str(payload.get("end", "")).strip()
    if end_date:
        parsed_end = date.fromisoformat(end_date)
        if parsed_end.isoformat() != end_date or parsed_end < parsed_date:
            raise ValueError("end must be YYYY-MM-DD and on or after date")

    checked = str(payload.get("checked", "")).strip() or datetime.now(
        ZoneInfo("America/New_York")
    ).date().isoformat()
    if date.fromisoformat(checked).isoformat() != checked:
        raise ValueError("checked must be YYYY-MM-DD")

    url = canonical_url(req_str("url"))
    source_raw = str(payload.get("source", "")).strip()
    source = canonical_url(source_raw) if source_raw else ""

    att_raw = payload.get("attendance") if isinstance(payload.get("attendance"), dict) else {}
    registration = str(att_raw.get("registration", "unconfirmed")).strip()
    price = str(att_raw.get("price", "unconfirmed")).strip()
    age = str(att_raw.get("age", "unconfirmed")).strip()
    if registration not in VALID_REGISTRATION:
        raise ValueError(f"Invalid attendance.registration: {registration}")
    if price not in VALID_PRICE:
        raise ValueError(f"Invalid attendance.price: {price}")
    if age not in VALID_AGE:
        raise ValueError(f"Invalid attendance.age: {age}")

    event = {
        "date": event_date,
        "time": req_str("time"),
        "title": req_str("title"),
        "attendance": {
            "registration": registration,
            "price": price,
            "age": age,
        },
        "venue": req_str("venue"),
        "category": req_str("category"),
        "status": req_str("status"),
        "description": req_str("description"),
        "url": url,
        "address": str(payload.get("address", "")).strip(),
        "checked": checked,
    }
    if end_date:
        event["end"] = end_date
    if source and source != url:
        event["source"] = source
    return event


class DashboardHandler(BaseHTTPRequestHandler):
    server_version = "NYCAIAfterHoursDashboard/1.0"

    def log_message(self, fmt: str, *args: object) -> None:
        sys.stderr.write(f"{self.address_string()} - [{self.log_date_time_string()}] {fmt % args}\n")

    def _send_json(self, status: int, data: object) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length > 2_000_000:
            raise ValueError("Request body too large")
        raw = self.rfile.read(length) if length else b"{}"
        parsed = json.loads(raw.decode("utf-8") or "{}")
        if not isinstance(parsed, dict):
            raise ValueError("JSON body must be an object")
        return parsed

    def _serve_file(self, base_dir: Path, rel_path: str) -> None:
        clean = rel_path.lstrip("/") or "index.html"
        target = (base_dir / clean).resolve()
        if base_dir.resolve() not in target.parents and target != base_dir.resolve():
            self.send_error(HTTPStatus.FORBIDDEN)
            return
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        ctype, _ = mimetypes.guess_type(str(target))
        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", ctype or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        parsed = urlsplit(self.path)
        path = parsed.path

        if path == "/api/status":
            catalog = read_catalog()
            batches = list_batches()
            pending_total = sum(b["pending_count"] for b in batches)
            auth_var = (
                "ANTHROPIC_AUTH_TOKEN"
                if os.getenv("ANTHROPIC_AUTH_TOKEN")
                else ("ANTHROPIC_API_KEY" if os.getenv("ANTHROPIC_API_KEY") else None)
            )
            default_model = (
                os.environ.get("ANTHROPIC_MODEL")
                or os.environ.get("CLAUDE_MODEL")
                or "sonnet"
            )
            self._send_json(
                HTTPStatus.OK,
                {
                    "has_api_key": bool(auth_var),
                    "auth_var": auth_var,
                    "base_url": os.environ.get("ANTHROPIC_BASE_URL", ""),
                    "has_sdk": bool(importlib.util.find_spec("claude_agent_sdk")),
                    "python_version": sys.version.split()[0],
                    "default_model": default_model,
                    "catalog_count": len(catalog),
                    "batch_count": len(batches),
                    "pending_count": pending_total,
                    "beats": BEATS,
                    "run": RUNNER.snapshot(),
                },
            )
            return

        if path == "/api/run/status":
            self._send_json(HTTPStatus.OK, RUNNER.snapshot())
            return

        if path == "/api/batches":
            self._send_json(HTTPStatus.OK, {"batches": list_batches()})
            return

        if path.startswith("/api/batches/"):
            filename = path[len("/api/batches/") :]
            try:
                bpath = safe_batch_path(filename)
                data = json.loads(bpath.read_text(encoding="utf-8"))
                self._send_json(HTTPStatus.OK, {"filename": bpath.name, "batch": data})
            except ValueError as exc:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            except FileNotFoundError:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Batch not found"})
            return

        if path == "/api/catalog":
            catalog = read_catalog()
            self._send_json(HTTPStatus.OK, {"count": len(catalog), "events": catalog})
            return

        if path == "/dashboard" or path == "/dashboard/":
            self._serve_file(DASHBOARD_DIR, "index.html")
            return

        if path.startswith("/dashboard/"):
            self._serve_file(DASHBOARD_DIR, path[len("/dashboard/") :])
            return

        self._serve_file(DIST_DIR, path)

    def do_POST(self) -> None:
        parsed = urlsplit(self.path)
        path = parsed.path

        try:
            body = self._read_json_body()
        except (ValueError, json.JSONDecodeError) as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        if path == "/api/plan":
            try:
                cmd = build_cli_args(body, plan_only=True)
                proc = subprocess.run(
                    cmd,
                    cwd=str(ROOT),
                    capture_output=True,
                    text=True,
                    timeout=20,
                    check=False,
                )
                if proc.returncode != 0:
                    self._send_json(
                        HTTPStatus.BAD_REQUEST,
                        {"error": proc.stderr.strip() or "Failed to generate plan"},
                    )
                    return
                self._send_json(HTTPStatus.OK, {"plan": json.loads(proc.stdout)})
            except (ValueError, subprocess.TimeoutExpired, json.JSONDecodeError) as exc:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        if path == "/api/run":
            if not body.get("approve_cost"):
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"error": "Explicit cost approval is required before running the Claude Agent SDK researcher."},
                )
                return
            if not (os.getenv("ANTHROPIC_AUTH_TOKEN") or os.getenv("ANTHROPIC_API_KEY")):
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"error": "Neither ANTHROPIC_AUTH_TOKEN nor ANTHROPIC_API_KEY is set in the environment. Set one locally or in Replit Secrets before starting a paid run."},
                )
                return
            if not importlib.util.find_spec("claude_agent_sdk"):
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"error": "claude-agent-sdk is not installed in this Python environment. Install it with: pip install -r research/requirements.txt"},
                )
                return
            try:
                cmd = build_cli_args(body, plan_only=False)
                snap = RUNNER.start(cmd)
                self._send_json(HTTPStatus.ACCEPTED, {"run": snap})
            except RuntimeError as exc:
                self._send_json(HTTPStatus.CONFLICT, {"error": str(exc)})
            except ValueError as exc:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return

        if path == "/api/run/stop":
            self._send_json(HTTPStatus.OK, {"run": RUNNER.stop()})
            return

        match = re.match(r"^/api/batches/([^/]+)/candidates/(\d+)/(approve|reject)$", path)
        if match:
            filename, idx_raw, action = match.groups()
            idx = int(idx_raw)
            try:
                bpath = safe_batch_path(filename)
            except (ValueError, FileNotFoundError) as exc:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": str(exc)})
                return

            with CATALOG_LOCK:
                batch = json.loads(bpath.read_text(encoding="utf-8"))
                candidates = batch.get("candidates")
                if not isinstance(candidates, list) or not 0 <= idx < len(candidates):
                    self._send_json(HTTPStatus.NOT_FOUND, {"error": "Candidate not found"})
                    return
                entry = candidates[idx]

                if action == "reject":
                    entry["review_status"] = "rejected"
                    note = str(body.get("note", "")).strip()
                    if note:
                        entry["review_note"] = note
                    entry["reviewed_at"] = datetime.now(timezone.utc).isoformat()
                    atomic_write_json(bpath, batch)
                    self._send_json(HTTPStatus.OK, {"candidate": entry})
                    return

                try:
                    event = validate_event_payload(body.get("event") or entry.get("event") or {})
                except ValueError as exc:
                    self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
                    return

                catalog = read_catalog()
                new_key = (event["date"], event["time"].casefold().strip(), canonical_url(event["url"]))
                existing_keys = {
                    (e["date"], e["time"].casefold().strip(), canonical_url(e["url"]))
                    for e in catalog
                }
                if new_key in existing_keys:
                    self._send_json(
                        HTTPStatus.CONFLICT,
                        {"error": "An event with the same date, time, and canonical URL already exists in dist/events.json."},
                    )
                    return

                catalog.append(event)
                catalog.sort(key=lambda e: (e["date"], e["time"], e["title"]))
                atomic_write_json(CATALOG_PATH, catalog)

                entry["event"] = event
                entry["review_status"] = "approved"
                entry["reviewed_at"] = datetime.now(timezone.utc).isoformat()
                atomic_write_json(bpath, batch)
                self._send_json(
                    HTTPStatus.OK,
                    {"candidate": entry, "catalog_count": len(catalog)},
                )
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"error": "Unknown endpoint"})


def main() -> None:
    port = int(os.environ.get("PORT", "5000"))
    host = os.environ.get("HOST", "0.0.0.0")
    server = ThreadingHTTPServer((host, port), DashboardHandler)
    sys.stderr.write(
        f"Serving NYC AI After Hours on http://{host}:{port}/ (Dashboard at http://{host}:{port}/dashboard)\n"
    )
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
