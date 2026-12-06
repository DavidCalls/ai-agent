(() => {
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;
  if (!g || !g.board.length) return { error: 'no game' };

  // Geometry: per layer, the cell footprint. Understand the stacking pattern.
  const layers = new Map();
  for (const t of g.board) {
    if (!layers.has(t.z)) layers.set(t.z, []);
    layers.get(t.z).push(t);
  }

  const zs = [...layers.keys()].sort((a, b) => a - b);
  const layerInfo = zs.map(z => {
    const ts = layers.get(z);
    const cells = new Set(ts.map(t => t.x + ',' + t.y));
    const types = {};
    ts.forEach(t => types[t.type] = (types[t.type] || 0) + 1);
    // does this layer overlap the layer below it?
    return {
      z,
      tiles: ts.length,
      uniqueCells: cells.size,
      cells: [...cells].sort(),
      types,
      // ids encode z-col-row
      idSample: ts.slice(0, 3).map(t => t.id)
    };
  });

  // For each type: which layers does it appear on? Is a type confined to a
  // contiguous band of layers (which makes it peelable)?
  const typeLayers = {};
  for (const t of g.board) {
    if (!typeLayers[t.type]) typeLayers[t.type] = new Set();
    typeLayers[t.type].add(t.z);
  }
  const typeBands = Object.entries(typeLayers).map(([ty, zs2]) => {
    const arr = [...zs2].sort((a, b) => a - b);
    let contiguous = true;
    for (let i = 1; i < arr.length; i++) if (arr[i] !== arr[i - 1] + 1) { contiguous = false; break; }
    return { type: Number(ty), count: g.board.filter(t => t.type === Number(ty)).length,
             zMin: arr[0], zMax: arr[arr.length - 1], nLayers: arr.length, contiguous, layers: arr };
  });

  // Distinct (x,y) cells overall and how they map across layers
  const allCells = new Set(g.board.map(t => t.x + ',' + t.y));

  return {
    mapId: g.mapId, total: g.total,
    nLayers: zs.length, zMin: zs[0], zMax: zs[zs.length - 1],
    uniqueCells: allCells.size,
    layerInfo: layerInfo.slice(0, 26),
    typeBands
  };
})()
