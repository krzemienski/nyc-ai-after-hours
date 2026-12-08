FROM alpine:3.22 AS build
RUN apk add --no-cache git
WORKDIR /app
COPY . .
RUN sh scripts/release.sh

FROM nginx:stable-alpine
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80
