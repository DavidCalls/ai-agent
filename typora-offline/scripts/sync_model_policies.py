#!/usr/bin/env python3
"""Compile the shared model policy into both native hosts, without runtime fetching."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
source=root/'Resources/Editor/model-policies.json'
raw=json.dumps(json.loads(source.read_text()),ensure_ascii=True,separators=(',',':'))
outputs={root/'Sources/TYModelPolicies.inc': 'static const char *TYModelPoliciesJSON = '+json.dumps(raw)+';\n',root/'windows/internal/polish/model-policies.json':raw+'\n'}
for p,text in outputs.items():
 if not p.exists() or p.read_text()!=text:p.write_text(text)
