import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { MathUtils, SRGBColorSpace, TextureLoader } from 'three';

import { roundedBox, roundedPlane } from './geometry.js';

const SCREEN = { width: 1.9, height: (1.9 * 812) / 375 };
const DEPTH = 0.2;
const TURN = Math.PI * 2;
const LEAN = 0.3;

const body = roundedBox(SCREEN.width + 0.16, SCREEN.height + 0.16, DEPTH, 0.3, 0.04);
const screen = roundedPlane(SCREEN.width, SCREEN.height, 0.22);
const pill = roundedPlane(0.42, 0.16, 0.08);
const dot = roundedPlane(0.16, 0.16, 0.08);

const LOGO = [
  { geometry: pill, x: -0.22, color: '#8fa8ff' },
  { geometry: dot, x: 0.14, color: '#ffb84d' },
  { geometry: dot, x: 0.37, color: '#ff8090' },
];

const Phone = ({ screens, active }) => {
  const group = useRef(null);
  const picture = useRef(null);
  const loaded = useLoader(TextureLoader, screens);
  const textures = useMemo(
    () =>
      loaded.map((source) => {
        const texture = source.clone();
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 8;
        return texture;
      }),
    [loaded]
  );

  // Each step is one full turn, so the picture changes while the back is facing us
  useFrame(({ clock, pointer }, delta) => {
    const { rotation, position } = group.current;
    const lean = active % 2 ? LEAN : -LEAN;
    const target = active * TURN + lean + pointer.x * 0.12;
    rotation.y = MathUtils.damp(rotation.y, target, 3.4, Math.min(delta, 0.05));
    rotation.x = MathUtils.damp(rotation.x, -pointer.y * 0.08, 3, delta);
    position.y = Math.sin(clock.elapsedTime * 0.9) * 0.05;

    const shown = MathUtils.clamp(Math.round(rotation.y / TURN), 0, textures.length - 1);
    if (picture.current.map !== textures[shown]) picture.current.map = textures[shown];
  });

  return (
    <group ref={group} rotation-y={-LEAN}>
      <mesh geometry={body}>
        <meshStandardMaterial color="#1a2038" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh geometry={screen} position-z={DEPTH / 2 + 0.003}>
        <meshBasicMaterial ref={picture} map={textures[0]} toneMapped={false} />
      </mesh>
      <group rotation-y={Math.PI} position-z={-DEPTH / 2 - 0.003}>
        {LOGO.map(({ geometry, x, color }) => (
          <mesh key={x} geometry={geometry} position-x={x}>
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const PhoneScene = ({ screens, active, running }) => (
  <Canvas
    dpr={[1, 2]}
    camera={{ position: [0, 0, 9.4], fov: 30 }}
    frameloop={running ? 'always' : 'never'}
    eventSource={document.getElementById('root')}
    eventPrefix="client"
  >
    <ambientLight intensity={1.4} />
    <directionalLight position={[4, 5, 6]} intensity={2.4} />
    <directionalLight position={[-5, 2, -4]} intensity={1.6} color="#8fa8ff" />
    <Phone screens={screens} active={active} />
  </Canvas>
);

export default PhoneScene;
