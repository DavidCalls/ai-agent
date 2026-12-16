# Fixed template. The client verifies the complete digest before sending to ECS.
# domain, job and init are validated and assigned by the client.
test "$(id -u)" = 0
test "$(uname -m)" = x86_64
docker compose version >/dev/null
base=/opt/kaigong-sites
root="$base/$domain"
test ! -L "$base" && test ! -L "$root"
if [ ! -d "$base" ]; then mkdir -m 700 "$base"; fi
test "$(stat -c %u:%a "$base")" = 0:700
exec 9>"$base/.lock"
flock -n 9
cd "$base"
if [ ! -e "$root" ]; then
    listeners=$(ss -ltnH)
    if grep -Eq ':443[[:space:]]' <<< "$listeners"; then exit 10; fi
    if ! command -v 1pctl >/dev/null; then
        test "$init" = yes
        test ! -e /opt/1panel
        test ! -e /usr/local/bin/1panel-core
        test -z "$(docker ps -aq)"
        if grep -Eq ':80[[:space:]]' <<< "$listeners"; then exit 11; fi
        work=$(mktemp -d "$base/init.XXXXXXXX")
        (
            cd "$work"
            pkg=1panel-v2.6.1-linux-amd64
            curl --proto '=https' -fsS --max-time 150 "https://resource.1panel.pro/v2/stable/v2.6.1/release/$pkg.tar.gz" -o pkg.tgz
            echo '15e6c31dabd54cebc5aea67dfe7f207789aa25f79744af48ad27af364f56b276  pkg.tgz' | sha256sum -c -
            tar -xzf pkg.tgz
            cd "$pkg"
            # Keep internal management services off the host network. Never open a firewall port.
            for unit in 1panel-core 1panel-agent; do
                dir=/etc/systemd/system/$unit.service.d
                mkdir "$dir"
                printf '[Service]\nPrivateNetwork=yes\n' > "$dir/kaigong.conf"
                if [ "$unit" = 1panel-agent ]; then
                    printf '[Unit]\nAfter=1panel-core.service\nJoinsNamespaceOf=1panel-core.service\n' >> "$dir/kaigong.conf"
                fi
            done
            grep -Eq '^[[:space:]]+Set_Firewall[[:space:]]*$' install.sh
            sed -i -E '/^[[:space:]]+Set_Firewall[[:space:]]*$/d' install.sh
            export PANEL_PASSWORD="Kg$(openssl rand -hex 10)"
            umask 022
            bash install.sh -y --lang zh --install-dir /opt --install-docker n --configure-accelerator n --replace-daemon-json n
        ) > "$work/install.log" 2>&1
        systemctl is-active --quiet 1panel-core
        systemctl is-active --quiet 1panel-agent
    fi
    command -v 1pctl >/dev/null
    mkdir "$root"
    cd "$root"
    printf '%s\n' "$domain" > managed
    mkdir www
    chmod 755 www
    cat > Caddyfile <<EOF
{
    auto_https disable_redirects
    admin off
}
$domain {
    root * /srv/current
    tls {
        issuer acme {
            disable_http_challenge
        }
    }
    file_server
}
EOF
    cat > compose.yml <<'EOF'
services:
  web:
    image: docker.m.daocloud.io/library/caddy@sha256:fc9cbc100585871d18d4e451cca7021785c90a7006087427ae5ceb3e4efe6424
    restart: unless-stopped
    security_opt: [no-new-privileges:true]
    ports: ["443:443/tcp"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - ./www:/srv:ro
      - ./tls:/data
      - ./config:/config
EOF
    printf 'kg-%s\n' "$job" > project
else
    cd "$root"
fi
test "$(cat managed)" = "$domain"
test -d www && test ! -L www
grep -Eq '^kg-[a-f0-9]{32}$' project
docker compose -p "$(cat project)" -f compose.yml up -d --no-recreate > startup.log 2>&1
mkdir -m 700 "$job"
if test -L www/current; then readlink www/current; else test ! -e www/current; echo empty; fi
