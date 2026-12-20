# syntax=docker/dockerfile:1
FROM --platform=$BUILDPLATFORM alpine:3.22 AS assets
COPY --from=artifacts /opentelemetry-javaagent.jar /opentelemetry-javaagent.jar
RUN echo 'da44154cea128257779c8a782b9651fd7c0c6aa177cd3810f9a867ac8509555d  /opentelemetry-javaagent.jar' | sha256sum -c - \
 && mkdir /state \
 && touch /state/.keep \
 && chown -R 65532:65532 /state \
 && chmod 0700 /state

FROM scratch
ARG TARGETARCH
ARG COLLECTOR_VERSION=0.1.0
LABEL org.opencontainers.image.title="trace-collector" \
      org.opencontainers.image.description="Longjw Cloud collector that ships application logs to the Trace Engine" \
      org.opencontainers.image.version="${COLLECTOR_VERSION}"
COPY --from=assets /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/ca-certificates.crt
COPY --from=assets /opentelemetry-javaagent.jar /opt/otel/opentelemetry-javaagent.jar
COPY --from=assets --chown=65532:65532 /state /state
COPY --from=artifacts --chmod=0555 /linux/${TARGETARCH}/trace-collector /trace-collector
USER 65532:65532
VOLUME ["/state"]
ENTRYPOINT ["/trace-collector"]
