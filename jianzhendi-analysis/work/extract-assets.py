#!/usr/bin/env python3
"""Extract logical Cocos asset names -> physical files for the cybersh (坚守阵地) mini-game.

Cocos Creator 3.x serialized asset layout (import/*.json):
  [version, [uuids...], [propNames...], [types...], ...]
SpriteFrame atlases: {"name": "...", "rect": [...], "offset": [...], "originalSize": [...]}
AudioClip: [.., [[0, "sfx_name", ".mp3", duration], -1], ..]
"""
import json, os, shutil
from pathlib import Path

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/assets')

BUNDLES = {
    'sounds':  '_subpackages_sounds_/subpackages/sounds',
    'texture': '_subpackages_texture_/subpackages/texture',
    'spine':   '_subpackages_spine_/subpackages/spine',
    'prefab':  '_subpackages_prefab_/subpackages/prefab',
    'app':     '__APP__',
}

def find_native(bundle_dir, uuid):
    native_root = bundle_dir / 'native'
    if not native_root.exists():
        return None
    for pre in os.listdir(native_root):
        d = native_root / pre
        if not d.is_dir():
            continue
        for f in os.listdir(d):
            if f.startswith(uuid):
                return d / f
    return None

def walk_imports(bundle_dir):
    imp = bundle_dir / 'import'
    if not imp.exists():
        return
    for p in sorted(imp.rglob('*.json')):
        yield p

def deep_find_names(node, out, kinds=('name', '_name')):
    """Collect asset logical names from a Cocos deserialized asset."""
    if isinstance(node, dict):
        for k, v in node.items():
            if k in kinds and isinstance(v, str) and v and not v.startswith('.') and ' ' not in v:
                out.add(v)
            deep_find_names(v, out, kinds)
    elif isinstance(node, list):
        for v in node:
            deep_find_names(v, out, kinds)

def collect(bundle_dir):
    cfgp = bundle_dir / 'config.json'
    cfg = json.load(open(cfgp)) if cfgp.exists() else {}
    out = []
    for p in walk_imports(bundle_dir):
        uuid = p.stem
        try:
            j = json.load(open(p))
        except Exception:
            continue
        names = set()
        deep_find_names(j, names)
        # Cocos prop-name table also carries the logical name (index 2 of the array)
        props = j[2] if isinstance(j, list) and len(j) > 2 and isinstance(j[2], list) else []
        prop_names = [x for x in props if isinstance(x, str) and x and not x.startswith('_')
                      and x not in ('cc.SpriteFrame', 'cc.SpriteAtlas', 'cc.Texture2D', 'cc.Prefab',
                                    'cc.AnimationClip', 'cc.TextAsset', 'cc.AudioClip', 'cc.Scene',
                                    'cc.SceneAsset', 'cc.Node', 'cc.CompPrefabInfo', 'cc.PrefabInfo',
                                    'cc.Asset', 'cc.AssetManager', 'sp.SkeletonData', 'cc.Asset',
                                    'cc.Material', 'cc.EffectAsset', 'cc.BitmapFont', 'cc.MeshRenderer',
                                    'cc.Mesh', 'cc.RenderTexture', 'cc.TextureCube', 'cc.VideoClip')]
        # atlas info: list of {"name":..., "rect":...}
        atlases = []
        def scan_atlas(node):
            if isinstance(node, dict):
                if 'name' in node and isinstance(node.get('name'), str) and 'rect' in node:
                    atlases.append(node)
                for v in node.values():
                    scan_atlas(v)
            elif isinstance(node, list):
                for v in node:
                    scan_atlas(v)
        scan_atlas(j)
        nat = find_native(bundle_dir, uuid)
        out.append({
            'uuid': uuid,
            'names': sorted(names),
            'prop_names': sorted(set(prop_names)),
            'atlases': [{'name': a['name'], 'rect': a.get('rect'), 'offset': a.get('offset'),
                         'originalSize': a.get('originalSize')} for a in atlases],
            'import': str(p),
            'native': str(nat) if nat else None,
        })
    return cfg, out

def safe(n):
    return ''.join(c if (c.isalnum() or c in '-_.') else '_' for c in n)

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for key, rel in BUNDLES.items():
        bd = SRC / rel
        if not bd.exists():
            print('skip', key); continue
        cfg, items = collect(bd)
        manifest[key] = {'bundle': rel, 'count': len(items), 'entries': items}
        print(f'{key}: {len(items)} imports, {sum(1 for i in items if i["native"])} natives')
    json.dump(manifest, open(OUT / '_manifest.json', 'w'), ensure_ascii=False, indent=1)

    # ---- audio: name from prop table, ext from native ----
    ad = OUT / 'audio'; ad.mkdir(exist_ok=True)
    n = 0
    for i in manifest.get('sounds', {}).get('entries', []):
        if not i['native']:
            continue
        base = Path(i['native']).stem
        nm = i['prop_names'][0] if i['prop_names'] else base
        shutil.copy2(i['native'], ad / (safe(nm) + Path(i['native']).suffix)); n += 1
    print('audio:', n)

    # ---- sprites: every native png, named by its atlas spriteframe names ----
    sd = OUT / 'sprites'; sd.mkdir(exist_ok=True)
    atlas_index = []
    n = 0
    for key in ('texture', 'spine', 'prefab', 'app'):
        for i in manifest.get(key, {}).get('entries', []):
            if not i['native'] or not i['native'].endswith('.png'):
                continue
            base = Path(i['native']).stem
            stem = safe(i['prop_names'][0]) if i['prop_names'] else base
            dst = sd / (f'{key}_{base}.png')
            shutil.copy2(i['native'], dst); n += 1
            if i['atlases']:
                atlas_index.append({'png': dst.name, 'uuid': i['uuid'],
                                    'frames': i['atlases']})
    print('sprites:', n)
    json.dump(atlas_index, open(OUT / '_atlas-index.json', 'w'), ensure_ascii=False, indent=1)
    print('atlas pngs with frames:', len(atlas_index))

if __name__ == '__main__':
    main()
