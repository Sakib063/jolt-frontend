import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { Color, MathUtils } from 'three';

import { STAGES } from '../content/jobs.js';
import { roundedBox } from './geometry.js';
import textTexture from './textTexture.js';

const CARD = { width: 1.72, height: 0.72, depth: 0.05 };
const COLUMN_GAP = 1.92;
const ROW_GAP = 0.86;
const TOP = 2;
const LOOSE_COLOR = new Color('#eef1f8');
const { damp, lerp } = MathUtils;

const cardGeometry = roundedBox(CARD.width, CARD.height, CARD.depth, 0.13);

// The same "random" numbers on every visit
const random = (seed) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};
const between = (seed, min, max) => lerp(min, max, random(seed));

const columnX = (column) => (column - 1) * COLUMN_GAP;

const CARDS = STAGES.flatMap(({ jobs, tint }, column) =>
  jobs.map(([title, company], row) => ({ title, company, tint, column, row }))
).map((card, i) => ({
  ...card,
  delay: random(i + 90) * 0.9,
  sorted: [columnX(card.column), TOP - card.row * ROW_GAP, 0],
  loose: [between(i + 1, -3.2, 3.4), between(i + 20, -3, 3), between(i + 40, -3, 2.4)],
  turn: [between(i + 50, -0.7, 0.7), between(i + 60, -0.9, 0.9), between(i + 70, -0.8, 0.8)],
}));

const Card = ({ card, sorted, still }) => {
  const group = useRef(null);
  const material = useRef(null);
  const state = useRef({ mix: still ? 1 : 0, sorted, since: 0 });
  const tint = useMemo(() => new Color(card.tint), [card.tint]);
  const label = useMemo(
    () =>
      textTexture(516, 216, [
        { text: card.title, x: 36, y: 94, size: 42, weight: 800, color: '#1a2038' },
        { text: card.company, x: 36, y: 152, size: 32, weight: 500, color: '#4a5270' },
      ]),
    [card]
  );

  useFrame(({ clock }, delta) => {
    const now = clock.elapsedTime;
    const current = state.current;
    if (current.sorted !== sorted) Object.assign(current, { sorted, since: now });
    const step = Math.min(delta, 0.05);
    if (still) current.mix = sorted ? 1 : 0;
    else if (now - current.since > card.delay) {
      current.mix = damp(current.mix, sorted ? 1 : 0, 3.2, step);
    }

    const { mix } = current;
    const drift = still ? 0 : Math.sin(now * 0.6 + card.delay * 9) * 0.14 * (1 - mix);
    const [x, y, z] = card.loose.map((from, axis) => lerp(from, card.sorted[axis], mix));
    group.current.position.set(x, y + drift, z);
    group.current.rotation.set(...card.turn.map((from) => (from + drift) * (1 - mix)));
    material.current.color.lerpColors(LOOSE_COLOR, tint, mix);
  });

  return (
    <group ref={group}>
      <mesh geometry={cardGeometry}>
        <meshStandardMaterial ref={material} roughness={0.8} />
      </mesh>
      <mesh position-z={CARD.depth / 2 + 0.004}>
        <planeGeometry args={[CARD.width, CARD.height]} />
        <meshBasicMaterial map={label} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
};

const ColumnLabel = ({ stage, column, sorted }) => {
  const material = useRef(null);
  const map = useMemo(
    () =>
      textTexture(516, 120, [
        { text: stage.label, x: 12, y: 80, size: 52, weight: 800, color: stage.color },
      ]),
    [stage]
  );
  useFrame((_, delta) => {
    material.current.opacity = damp(material.current.opacity, sorted ? 1 : 0, 3, delta);
  });
  return (
    <mesh position={[columnX(column), TOP + 0.62, 0]}>
      <planeGeometry args={[CARD.width, 0.4]} />
      <meshBasicMaterial ref={material} map={map} transparent opacity={0} toneMapped={false} />
    </mesh>
  );
};

const Board = ({ sorted, still }) => {
  const group = useRef(null);
  const { width, height } = useThree((state) => state.viewport);
  const isWide = width > height * 1.15;
  const scale = isWide ? Math.min(width / 12.4, 1.05) : Math.min(width / 6.4, 0.85);

  // The board leans gently towards the pointer
  useFrame(({ pointer }, delta) => {
    const [x, y] = still ? [0, 0] : [pointer.x, pointer.y];
    const { rotation } = group.current;
    rotation.y = damp(rotation.y, (isWide ? -0.34 : -0.12) + x * 0.14, 3, delta);
    rotation.x = damp(rotation.x, 0.06 - y * 0.1, 3, delta);
  });

  return (
    <group
      ref={group}
      position={isWide ? [width * 0.215, 0, 0] : [0, -height * 0.22, 0]}
      scale={scale}
    >
      {STAGES.map((stage, column) => (
        <ColumnLabel key={stage.label} {...{ stage, column, sorted }} />
      ))}
      {CARDS.map((card) => (
        <Card key={card.title} {...{ card, sorted, still }} />
      ))}
    </group>
  );
};

const JobsScene = ({ sorted, still, running }) => (
  <Canvas
    dpr={[1, 2]}
    camera={{ position: [0, 0, 10], fov: 40 }}
    flat
    frameloop={running ? 'always' : 'never'}
    eventSource={document.getElementById('root')}
    eventPrefix="client"
  >
    <ambientLight intensity={2.2} />
    <directionalLight position={[3, 5, 8]} intensity={1.3} />
    <Board sorted={sorted} still={still} />
  </Canvas>
);

export default JobsScene;
