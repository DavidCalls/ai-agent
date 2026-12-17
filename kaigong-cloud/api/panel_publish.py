"""Fixed template that writes the validated artifact into the panel's site directory."""

from hosting_skill import prefix


def upload(job):
    return (
        prefix(job)
        + "target="
        + job["site_path"]
        + "\n"
        + r"""
test "$(id -u)" = 0
case "$target" in
  /opt/1panel/*/sites/*/index) ;;
  *) exit 22 ;;
esac
work=$(mktemp -d "/tmp/kaigong-upload-$job.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir -m 755 "$work/site"
printf '%s' '@@ARTIFACT@@' | base64 -d > "$work/site.tgz"
tar -m --no-same-owner -xzf "$work/site.tgz" -C "$work/site"
test -s "$work/site/index.html"
find "$target" -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +
cp -a "$work/site/." "$target/"
test -s "$target/index.html"
find "$target" -type d -exec chmod 755 {} +
rm -rf -- "$work"
trap - EXIT
printf '{"uploaded":true}\n'
"""
    )
