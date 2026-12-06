import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from events import EventStore
from server import create_server


def event(**changes):
    return dict(id='a', room_id='demo', type='comment', nickname='观众', content='加入', **changes)


class StoreTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.path = Path(self.tmp.name) / 'events.db'
        self.store = EventStore(self.path)

    def tearDown(self):
        self.tmp.cleanup()

    def test_retry_is_deduplicated_and_survives_restart(self):
        self.assertTrue(self.store.add(event()))
        self.assertFalse(self.store.add(event()))
        reopened = EventStore(self.path)
        self.assertEqual(reopened.snapshot()['stats']['events'], 1)

    def test_room_scopes_message_ids(self):
        self.store.add(event())
        other = event()
        other['room_id'] = 'second'
        self.assertTrue(self.store.add(other))

    def test_quantities_not_message_counts(self):
        for kind, count in [('like', 12), ('gift', 3), ('follow', 1), ('member', 1)]:
            item = event()
            item.update(id=kind, type=kind, count=count, gift_name='玫瑰' if kind == 'gift' else '')
            self.store.add(item)
        stats = self.store.snapshot()['stats']
        self.assertEqual(stats['like'], 12)
        self.assertEqual(stats['gift'], 3)
        self.assertEqual(stats['events'], 4)

    def test_invalid_input_never_persists(self):
        cases = [None, [], {}, event()]
        cases[-1]['type'] = 'unknown'
        for count in [True, 0, -1, 1.5, '3', 1000001]:
            item = event()
            item.update(type='like', count=count)
            cases.append(item)
        for item in cases:
            with self.subTest(item=item), self.assertRaises(ValueError):
                self.store.add(item)
        self.assertEqual(self.store.snapshot()['stats']['events'], 0)


class HttpTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.http = create_server(port=0, db=Path(self.tmp.name) / 'events.db')
        self.worker = threading.Thread(target=self.http.serve_forever, daemon=True)
        self.worker.start()
        self.base = 'http://127.0.0.1:' + str(self.http.server_port)

    def tearDown(self):
        self.http.shutdown()
        self.http.server_close()
        self.worker.join()
        self.tmp.cleanup()

    def post(self, path, body, **headers):
        return urlopen(Request(self.base + path, data=body, headers={'Content-Type': 'application/json', **headers}), timeout=3)

    def test_ingestion_export_and_duplicate_response(self):
        data = json.dumps(event()).encode()
        with self.post('/api/events', data) as response:
            self.assertEqual(response.status, 201)
        with self.post('/api/events', data) as response:
            self.assertFalse(json.load(response)['accepted'])
        with urlopen(self.base + '/api/export', timeout=3) as response:
            self.assertEqual(len(json.load(response)), 1)
        with urlopen(self.base + '/', timeout=3) as response:
            self.assertIn('模拟', response.read().decode())

    def test_bad_json_and_cross_origin_writes_rejected(self):
        for body, headers, status in [(b'{', {}, 400), (b'null', {}, 400), (b'{}', {'Origin': 'https://example.com'}, 403)]:
            with self.subTest(status=status), self.assertRaises(HTTPError) as context:
                self.post('/api/events', body, **headers)
            self.assertEqual(context.exception.code, status)


if __name__ == '__main__':
    unittest.main()
