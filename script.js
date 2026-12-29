// Static illustration: a mathematical surface, not participant or study data.
const mesh = document.getElementById('mesh');
if (mesh) {
  const ns = 'http://www.w3.org/2000/svg';
  const point = (u, v) => {
    const x = (u - 12) / 12, y = (v - 10) / 10;
    const z = Math.sin(x * 2.8 + y * 1.7) * 0.6 + Math.cos(y * 3) * 0.3;
    return [240 + x * 145 + y * 67, 208 + y * 74 - x * 27 - z * 78];
  };
  for (let v = 0; v <= 20; v++) {
    for (let u = 0; u <= 24; u++) {
      const [x, y] = point(u, v);
      for (const [du, dv] of [[1, 0], [0, 1]]) {
        if (u + du > 24 || v + dv > 20) continue;
        const [xx, yy] = point(u + du, v + dv);
        const line = document.createElementNS(ns, 'line');
        Object.entries({x1:x, y1:y, x2:xx, y2:yy, stroke:'url(#mesh-color)', 'stroke-width':0.7, opacity:0.48}).forEach(([k, val]) => line.setAttribute(k, val));
        mesh.appendChild(line);
      }
      if ((u + v) % 3 === 0) {
        const dot = document.createElementNS(ns, 'circle');
        Object.entries({cx:x, cy:y, r:1.35, fill:(u + v) % 9 === 0 ? '#e8b48c' : '#c4e1d3'}).forEach(([k,val]) => dot.setAttribute(k,val));
        mesh.appendChild(dot);
      }
    }
  }
}
