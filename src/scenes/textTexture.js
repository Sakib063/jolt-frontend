import { CanvasTexture, SRGBColorSpace } from 'three';

// Draws lines of text on a transparent picture. Load the page font first.
const textTexture = (width, height, lines) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  for (const { text, x, y, size, weight, color } of lines) {
    context.font = `${weight} ${size}px Manrope, sans-serif`;
    context.fillStyle = color;
    context.fillText(text, x, y);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

export default textTexture;
