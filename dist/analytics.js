(() => {
  'use strict';

  const page = location.pathname.endsWith('/summit-2026.html') ? 'summit'
    : location.pathname.endsWith('/system.html') ? 'design_system' : 'calendar';

  function trackEvent(name, data = {}) {
    const payload = { page, ...data };
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, payload);
      }
    } catch {
      // Measurement must never interrupt browsing or navigation.
    }
    try {
      const result = window.umami?.track(name, payload);
      result?.catch?.(() => {});
    } catch {
      // Measurement must never interrupt browsing or navigation.
    }
  }

  function resultCount() {
    return page === 'summit'
      ? document.querySelectorAll('.day article:not([hidden])').length
      : document.querySelectorAll('#results .record').length;
  }

  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor || event.defaultPrevented) return;
    const url = new URL(anchor.href, location.href);
    const local = url.origin === location.origin;
    const resource = {
      'source.zip': 'source_zip',
      'source.bundle': 'git_bundle',
      'events.json': 'event_data',
      'nk-system.css': 'design_system_css',
    }[url.pathname.split('/').pop()];
    if (local && resource) {
      trackEvent('resource_opened', { resource });
      return;
    }

    const card = anchor.closest('.record, .day article');
    if (card) {
      const details = {
        event_title: card.querySelector('h4')?.textContent.trim() || '',
        category: card.dataset.type || card.querySelector('.meta')?.textContent.split('·').pop().trim() || '',
      };
      if (url.hostname === 'www.google.com' && url.pathname.startsWith('/maps')) {
        trackEvent('venue_map_opened', details);
      } else if (anchor.textContent.trim() === 'Source') {
        trackEvent('event_source_opened', details);
      } else {
        trackEvent('event_link_clicked', {
          ...details,
          action: anchor.textContent.trim(),
          host: url.hostname,
        });
      }
      return;
    }

    if (anchor.closest('#communities')) {
      trackEvent('community_opened', {
        community: anchor.textContent.trim(),
        host: url.hostname,
      });
    } else if (anchor.id === 'maplink' || url.hostname === 'www.google.com' && url.pathname.startsWith('/maps')) {
      trackEvent('venue_map_opened', { location: 'guide' });
    } else if (!local && anchor.closest('#pass')) {
      trackEvent('summit_info_opened', { topic: anchor.textContent.trim() });
    }
  });

  let searchTimer;
  let lastSearch = '';
  document.addEventListener('input', event => {
    if (event.target.id !== 'query') return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const value = event.target.value.trim();
      if (!value || value === lastSearch) {
        if (!value) lastSearch = '';
        return;
      }
      lastSearch = value;
      trackEvent('calendar_searched', {
        query_length: value.length <= 10 ? '1–10' : value.length <= 30 ? '11–30' : '31+',
        results_count: resultCount(),
      });
    }, 600);
  });

  document.addEventListener('change', event => {
    const control = event.target;
    if (!(control instanceof HTMLSelectElement)) return;
    if (control.closest('#events')) {
      trackEvent('calendar_filter_changed', {
        filter: control.id,
        value: control.value || 'all',
        results_count: resultCount(),
      });
    } else if (page === 'summit' && ['day', 'type'].includes(control.id)) {
      trackEvent('summit_filter_changed', {
        filter: control.id,
        value: control.value || 'all',
        results_count: resultCount(),
      });
    } else if (page === 'summit' && control.id === 'venue') {
      trackEvent('venue_selected', { venue_index: control.selectedIndex });
    }
  });
})();
