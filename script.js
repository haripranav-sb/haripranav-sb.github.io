// Draw a decorative mathematical surface, not participant or study data.
const meshContainer = document.getElementById("mesh");

if (meshContainer) {
  const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  const COLUMN_COUNT = 24;
  const ROW_COUNT = 20;

  // Project a point on the mathematical surface into SVG coordinates.
  function projectSurfacePoint(column, row) {
    const x = (column - 12) / 12;
    const y = (row - 10) / 10;
    const height =
      Math.sin(x * 2.8 + y * 1.7) * 0.6 + Math.cos(y * 3) * 0.3;

    return [
      240 + x * 145 + y * 67,
      208 + y * 74 - x * 27 - height * 78,
    ];
  }

  // Create an SVG element with attributes and append it to the mesh.
  function appendSvgElement(tagName, attributes) {
    const element = document.createElementNS(SVG_NAMESPACE, tagName);

    for (const [name, value] of Object.entries(attributes)) {
      element.setAttribute(name, value);
    }

    meshContainer.appendChild(element);
  }

  for (let row = 0; row <= ROW_COUNT; row++) {
    for (let column = 0; column <= COLUMN_COUNT; column++) {
      const [x, y] = projectSurfacePoint(column, row);

      // Connect each point to its right and lower neighbors.
      for (const [columnOffset, rowOffset] of [[1, 0], [0, 1]]) {
        const nextColumn = column + columnOffset;
        const nextRow = row + rowOffset;

        if (nextColumn > COLUMN_COUNT || nextRow > ROW_COUNT) {
          continue;
        }

        const [nextX, nextY] = projectSurfacePoint(nextColumn, nextRow);

        appendSvgElement("line", {
          x1: x,
          y1: y,
          x2: nextX,
          y2: nextY,
          stroke: "url(#mesh-color)",
          "stroke-width": 0.7,
          opacity: 0.48,
        });
      }

      // Highlight every third point, with an accent on every ninth.
      if ((column + row) % 3 === 0) {
        appendSvgElement("circle", {
          cx: x,
          cy: y,
          r: 1.35,
          fill: (column + row) % 9 === 0 ? "#e8b48c" : "#c4e1d3",
        });
      }
    }
  }
}
