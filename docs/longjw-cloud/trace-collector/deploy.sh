#!/bin/sh
set -eu

: "${TRACE_COLLECTOR_IMAGE:?set TRACE_COLLECTOR_IMAGE}"
: "${TRACE_DEPLOY_DIR:?set TRACE_DEPLOY_DIR}"
: "${TRACE_STACK_NAME:?set TRACE_STACK_NAME}"
case "$TRACE_DEPLOY_DIR" in /*) ;; *) echo "TRACE_DEPLOY_DIR must be absolute" >&2; exit 2 ;; esac
if [ ! -d "$TRACE_DEPLOY_DIR/logs" ]; then
  echo "Create $TRACE_DEPLOY_DIR/logs and grant the application write access and collector read access" >&2
  exit 2
fi

script_dir=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
compose() {
  docker compose -p "$TRACE_STACK_NAME" -f "$script_dir/compose.yaml" "$@"
}
compose config --quiet
if ! docker image inspect "$TRACE_COLLECTOR_IMAGE" >/dev/null 2>&1; then
  docker pull "$TRACE_COLLECTOR_IMAGE"
fi
mkdir -p "$TRACE_DEPLOY_DIR/probe"
probe=$(mktemp "$TRACE_DEPLOY_DIR/.javaagent.XXXXXX")
trap 'rm -f "$probe"' EXIT HUP INT TERM
docker run --rm --network none --read-only --cap-drop=ALL --security-opt no-new-privileges \
  --mount type=tmpfs,destination=/state "$TRACE_COLLECTOR_IMAGE" export-java-agent > "$probe"
test -s "$probe"
chmod 0444 "$probe"
mv "$probe" "$TRACE_DEPLOY_DIR/probe/opentelemetry-javaagent.jar"
install -m 0444 "$script_dir/logback-collector.xml" "$TRACE_DEPLOY_DIR/probe/logback.xml"
compose up -d
