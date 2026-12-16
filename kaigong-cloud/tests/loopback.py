"""Replace only the last mile in the isolated demo installation."""
from pathlib import Path

def attach(home, endpoint):
    assert endpoint.startswith("http://127.0.0.1:")
    lib=Path(home)/".local/share/kaigong-cloud"
    (lib/"local_fixture.py").write_bytes(Path(__file__).with_name("panel.py").read_bytes())
    with (lib/"cloud.py").open("a") as f:
        f.write(f'\nFIXTURE_URL = {endpoint!r}\n'+'''
import local_fixture as fixture
def local(p):
    ensure(p["domain"]=="demo.test" and p["instance"]=="i-fixture","TEST_TARGET_ONLY")
    return {**p,"panel":FIXTURE_URL,"legacy":False}
def verify(p,files):
    return fixture.verify(local(p),files)
class ECS(fixture.Panel):
    def __init__(self,p):
        super().__init__(local(p))
def publish(e,files,jid,deadline,lease):
    ensure(sha(lease["runtime"].encode())==RUNTIME_SHA,"BAD_RUNTIME")
    old=e.snapshot(files)
    seq=[i for i in lease["sequence"] if old.get(list(files)[i])!=list(files.values())[i]]
    return fixture.publish(e,files,old,jid,deadline,seq)
def restore(e,record):
    ensure(e.root==record["root"],"TARGET_CHANGED")
    return fixture.restore(e,record)
''')
