#!/usr/bin/env python3
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
items=json.loads((root/'Resources/Editor/shortcuts.json').read_text())
raw=json.dumps(items,ensure_ascii=True,separators=(',',':'))
outputs={root/'Sources/TYShortcuts.inc':'static const char *TYShortcutsJSON = '+json.dumps(raw)+';\n',root/'Resources/Editor/shortcuts.js':'window.MojianShortcuts = '+raw+';\n'}
for path,text in outputs.items():
 if not path.exists() or path.read_text()!=text:path.write_text(text)
lines=['# 段落快捷键','','Mac 使用 Command（⌘），Windows 使用 Ctrl。Option（⌥）对应 Windows 的 Alt。','','| 功能 | Mac | Windows |','| --- | --- | --- |']
for item in items:
 suffix=('Option+' if item['alt'] else '')+('Shift+' if item['shift'] else '')+item['key'].upper()
 lines.append('| '+item['title']+' | Command+'+suffix+' | Ctrl+'+suffix.replace('Option+','Alt+')+' |')
lines+=['','代码块右键可切换语言或删除整块；代码内容按语言高亮。AIGC 保持 Command/Ctrl 按住后依次按 A、I 的组合。']
(root/'docs/shortcuts.md').write_text('\n'.join(lines)+'\n')
