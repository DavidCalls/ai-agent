FROM mirror.ccs.tencentyun.com/library/python@sha256:1475c4f5b6bcb7d35e57661d6f5d7429ec4041275633c15f2b49350ac898276d
RUN sed -i 's|deb.debian.org|mirrors.cloud.tencent.com|g' /etc/apt/sources.list.d/debian.sources && apt-get update && apt-get install -y --no-install-recommends openjdk-17-jre-headless ca-certificates \
    && pip install -i https://mirrors.cloud.tencent.com/pypi/simple --no-cache-dir gunicorn==23.0.0 \
    && mkdir -p /srv/kg /var/lib/kg && chown 10001:10001 /var/lib/kg
WORKDIR /srv/kg
ADD server.tar.gz /srv/kg/
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 KG_DB=/var/lib/kg/cloud.db KG_DOWNLOADS=/releases
USER 10001:10001
WORKDIR /srv/kg/api
CMD ["gunicorn","--bind","0.0.0.0:8840","--workers","2","--threads","3","--timeout","45","--limit-request-line","4096","wsgi:application"]
