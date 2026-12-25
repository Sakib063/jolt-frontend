import { ExtrudeGeometry, Shape, ShapeGeometry } from 'three';

const roundedShape = (width, height, radius) => {
  const [x, y] = [width / 2, height / 2];
  const shape = new Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5);
  return shape;
};

// A solid with rounded corners, centred on its own middle
export const roundedBox = (width, height, depth, radius, bevel = 0) => {
  const geometry = new ExtrudeGeometry(
    roundedShape(width - bevel * 2, height - bevel * 2, radius - bevel),
    {
      depth: depth - bevel * 2,
      bevelEnabled: bevel > 0,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 5,
      curveSegments: 16,
    }
  );
  return geometry.center();
};

// A flat rounded rectangle whose picture fills it from edge to edge
export const roundedPlane = (width, height, radius) => {
  const geometry = new ShapeGeometry(roundedShape(width, height, radius), 16);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < uv.count; i += 1) {
    uv.setXY(i, position.getX(i) / width + 0.5, position.getY(i) / height + 0.5);
  }
  return geometry;
};
