import { Billboard, Environment, OrbitControls, RoundedBox, Sparkles, Text } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { memo, useEffect, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';

type SceneProps = {
  nightMode: boolean;
};

type Vec3 = [number, number, number];

const colors = {
  bgDay: '#ffe6ef',
  bgNight: '#251938',
  wall: '#ffe2ec',
  wallTrim: '#ffb4d0',
  floor: '#f8d3bf',
  blockPink: '#ff9fc5',
  rose: '#ff5fa6',
  cream: '#fff8ef',
  mint: '#bdf2dd',
  lavender: '#d8c9ff',
  lemon: '#ffe99d',
  wood: '#e6b27f',
  hair: '#211d27',
  ink: '#302634',
  skin: '#ffe5d8'
};

export function KittyGiftScene({ nightMode }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [6.8, 4.7, 8.4], fov: 43, near: 0.1, far: 70 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      shadows
    >
      <color attach="background" args={[nightMode ? colors.bgNight : colors.bgDay]} />
      <fog attach="fog" args={[nightMode ? '#34264b' : '#ffe7f1', 13, 30]} />

      <ambientLight intensity={nightMode ? 0.95 : 1.5} color={nightMode ? '#ffc7dc' : '#fff0f5'} />
      <directionalLight
        castShadow
        position={[4.5, 7.5, 5.8]}
        intensity={nightMode ? 0.95 : 1.85}
        color="#ffd9e7"
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[0, 2.9, 1.8]} intensity={nightMode ? 1.8 : 0.35} color="#ff87bd" />
      <pointLight position={[-3.8, 2.4, -1.8]} intensity={nightMode ? 0.7 : 0.18} color="#ffe8a5" />

      <group position={[0, -0.72, 0]}>
        <CloudIsland />
        <VoxelBedroom nightMode={nightMode} />
        <FloatingTitle />
        <FloatingHearts />
        <MagicPetals />
      </group>

      <PastelClouds nightMode={nightMode} />
      <Sparkles count={nightMode ? 78 : 56} scale={[8, 4.8, 8]} size={2.1} speed={0.2} opacity={0.55} color="#fff7fb" />
      <Environment preset="apartment" />
      <ResponsiveCamera />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.075}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
        panSpeed={0.34}
        minDistance={6}
        maxDistance={12.5}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2.04}
        target={[0, 1.38, 0]}
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN
        }}
      />
    </Canvas>
  );
}

function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const perspective = camera as THREE.PerspectiveCamera;
    const compact = size.width < 720;
    perspective.position.set(compact ? 6.2 : 6.8, compact ? 4.6 : 4.7, compact ? 11.2 : 8.4);
    perspective.fov = compact ? 48 : 43;
    perspective.updateProjectionMatrix();
  }, [camera, size.width]);

  return null;
}

function VoxelBedroom({ nightMode }: SceneProps) {
  return (
    <group position={[0, 0.24, 0]} scale={[1.14, 1.12, 1.14]}>
      <RoomShell />
      <VoxelFloorPattern />
      <VoxelBed />
      <AnimeGirl />
      <MemoryWall />
      <ToyCorner />
      <FlowersAndBooks />
      <KawaiiRoomCharms />
      <FairyLightString nightMode={nightMode} />
    </group>
  );
}

function RoomShell() {
  return (
    <group>
      <VoxelBlock position={[0, 0.12, 0]} scale={[4.7, 0.24, 3.55]} color={colors.floor} radius={0.045} receiveShadow />
      <VoxelBlock position={[0, 1.58, -1.74]} scale={[4.7, 2.95, 0.24]} color={colors.wall} radius={0.055} castShadow receiveShadow />
      <VoxelBlock position={[-2.35, 1.58, 0]} scale={[0.24, 2.95, 3.55]} color="#ffd7e5" radius={0.055} castShadow receiveShadow />
      <VoxelBlock position={[2.35, 1.58, 0]} scale={[0.24, 2.95, 3.55]} color="#ffd7e5" radius={0.055} castShadow receiveShadow />
      <VoxelBlock position={[0, 3.04, -0.02]} scale={[4.92, 0.22, 3.72]} color="#ffc2d9" radius={0.06} castShadow />

      {[-1.8, -0.9, 0, 0.9, 1.8].map((x) => (
        <VoxelBlock key={x} position={[x, 0.29, 1.55]} scale={[0.72, 0.12, 0.18]} color="#f1b98d" radius={0.025} />
      ))}
      <VoxelBlock position={[0, 2.98, 1.68]} scale={[4.8, 0.14, 0.16]} color={colors.wallTrim} radius={0.035} castShadow />
      <VoxelBlock position={[-2.3, 1.62, 1.68]} scale={[0.16, 2.76, 0.16]} color={colors.wallTrim} radius={0.035} castShadow />
      <VoxelBlock position={[2.3, 1.62, 1.68]} scale={[0.16, 2.76, 0.16]} color={colors.wallTrim} radius={0.035} castShadow />
    </group>
  );
}

function VoxelFloorPattern() {
  const tiles = useMemo(() => {
    const result: { position: Vec3; color: string }[] = [];
    for (let x = -2; x <= 2; x += 1) {
      for (let z = -1; z <= 1; z += 1) {
        result.push({
          position: [x * 0.82, 0.27, z * 0.78],
          color: (x + z) % 2 === 0 ? '#ffe8de' : '#ffd7c6'
        });
      }
    }
    return result;
  }, []);

  return (
    <group>
      {tiles.map((tile) => (
        <VoxelBlock key={`${tile.position[0]}-${tile.position[2]}`} position={tile.position} scale={[0.74, 0.045, 0.7]} color={tile.color} radius={0.018} />
      ))}
      <VoxelBlock position={[0.08, 0.34, 0.55]} scale={[1.55, 0.06, 1.05]} color="#ffd8e8" radius={0.08} />
      <VoxelBlock position={[0.08, 0.39, 0.55]} scale={[1.12, 0.035, 0.7]} color="#fff5fa" radius={0.055} />
    </group>
  );
}

function VoxelBed() {
  return (
    <group position={[-1.18, 0.46, -0.7]} rotation={[0, 0.03, 0]}>
      <VoxelBlock position={[0, 0.22, 0]} scale={[1.62, 0.44, 1.16]} color={colors.blockPink} radius={0.07} castShadow receiveShadow />
      <VoxelBlock position={[0, 0.52, 0.08]} scale={[1.48, 0.22, 1]} color={colors.cream} radius={0.065} castShadow />
      <VoxelBlock position={[0.02, 0.66, 0.22]} scale={[1.2, 0.16, 0.66]} color="#ffd6e5" radius={0.055} castShadow />
      <VoxelBlock position={[-0.56, 0.82, -0.38]} scale={[0.48, 0.16, 0.34]} color="#fff8fc" radius={0.055} castShadow />
      <HeartVoxel position={[0.34, 0.84, -0.37]} scale={0.16} color={colors.rose} />
      <MoonPillow position={[-0.1, 0.86, -0.38]} />
      <VoxelBlock position={[0, 0.5, -0.66]} scale={[1.75, 0.72, 0.18]} color="#ff88b8" radius={0.055} castShadow />
      <VoxelBlock position={[-0.92, 0.34, 0]} scale={[0.18, 0.58, 1.18]} color="#e2a673" radius={0.04} castShadow />
      <VoxelBlock position={[0.92, 0.34, 0]} scale={[0.18, 0.58, 1.18]} color="#e2a673" radius={0.04} castShadow />
    </group>
  );
}

function AnimeGirl() {
  const root = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftEye = useRef<THREE.Mesh>(null);
  const rightEye = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (root.current) {
      const breath = 1 + Math.sin(t * 2) * 0.018;
      root.current.scale.set(1, breath, 1);
      root.current.position.y = 0.82 + Math.sin(t * 1.35) * 0.012;
    }

    if (rightArm.current) {
      const wave = t % 7.5;
      rightArm.current.rotation.z = wave < 1.8 ? -0.76 - Math.sin(wave * 10.5) * 0.3 : -0.72;
    }

    const blink = t % 4.9;
    const eyeY = blink > 4.56 ? 0.1 : 1;
    if (leftEye.current && rightEye.current) {
      leftEye.current.scale.y = eyeY;
      rightEye.current.scale.y = eyeY;
    }
  });

  return (
    <group ref={root} position={[-0.98, 0.82, -0.2]} rotation={[0, 0.25, 0]}>
      <VoxelBlock position={[0, 0.25, 0]} scale={[0.44, 0.5, 0.34]} color="#ff77ad" radius={0.06} castShadow />
      <mesh castShadow position={[0, 0.68, 0]}>
        <sphereGeometry args={[0.29, 28, 18]} />
        <meshStandardMaterial color={colors.skin} roughness={0.64} />
      </mesh>
      <mesh castShadow position={[0, 0.82, -0.04]} scale={[1.04, 0.62, 0.86]}>
        <sphereGeometry args={[0.3, 28, 16]} />
        <meshStandardMaterial color={colors.hair} roughness={0.58} />
      </mesh>
      <VoxelBlock position={[-0.18, 0.79, 0.16]} scale={[0.18, 0.2, 0.09]} color={colors.hair} radius={0.025} castShadow />
      <VoxelBlock position={[0.18, 0.79, 0.15]} scale={[0.18, 0.2, 0.09]} color={colors.hair} radius={0.025} castShadow />
      <mesh ref={leftEye} position={[-0.1, 0.69, 0.27]}>
        <sphereGeometry args={[0.026, 12, 8]} />
        <meshStandardMaterial color={colors.ink} />
      </mesh>
      <mesh ref={rightEye} position={[0.1, 0.69, 0.27]}>
        <sphereGeometry args={[0.026, 12, 8]} />
        <meshStandardMaterial color={colors.ink} />
      </mesh>
      <mesh position={[-0.16, 0.62, 0.275]} scale={[1, 0.55, 0.35]}>
        <sphereGeometry args={[0.045, 12, 8]} />
        <meshStandardMaterial color="#ff9fc5" roughness={0.72} />
      </mesh>
      <mesh position={[0.16, 0.62, 0.275]} scale={[1, 0.55, 0.35]}>
        <sphereGeometry args={[0.045, 12, 8]} />
        <meshStandardMaterial color="#ff9fc5" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.6, 0.285]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.045, 0.006, 8, 18, Math.PI]} />
        <meshStandardMaterial color="#b84d69" />
      </mesh>
      <VoxelBlock position={[-0.18, -0.1, 0.08]} scale={[0.14, 0.36, 0.14]} color={colors.skin} radius={0.04} castShadow />
      <VoxelBlock position={[0.18, -0.1, 0.08]} scale={[0.14, 0.36, 0.14]} color={colors.skin} radius={0.04} castShadow />
      <VoxelArm position={[-0.32, 0.34, 0.02]} rotation={[0.1, 0, 0.58]} />
      <group ref={rightArm} position={[0.32, 0.34, 0.02]} rotation={[0.1, 0, -0.72]}>
        <VoxelArm position={[0, 0, 0]} rotation={[0, 0, 0]} />
      </group>
      <Bow position={[0.2, 0.92, 0.18]} scale={0.16} />
    </group>
  );
}

function VoxelArm({ position, rotation }: { position: Vec3; rotation: Vec3 }) {
  return (
    <group position={position} rotation={rotation}>
      <VoxelBlock position={[0, -0.14, 0]} scale={[0.11, 0.34, 0.11]} color={colors.skin} radius={0.035} castShadow />
      <mesh castShadow position={[0, -0.34, 0]}>
        <sphereGeometry args={[0.06, 12, 8]} />
        <meshStandardMaterial color={colors.skin} roughness={0.64} />
      </mesh>
    </group>
  );
}

function MemoryWall() {
  const frames = [
    { position: [-1.42, 1.82, -1.61] as Vec3, color: colors.lemon, inner: '#fff9cf' },
    { position: [-0.46, 1.96, -1.61] as Vec3, color: colors.mint, inner: '#e6fff5' },
    { position: [0.55, 1.82, -1.61] as Vec3, color: colors.lavender, inner: '#f3eeff' },
    { position: [1.42, 1.98, -1.61] as Vec3, color: '#ffc0d8', inner: '#fff2f8' }
  ];

  return (
    <group>
      {frames.map((frame) => (
        <group key={frame.position.join('-')} position={frame.position}>
          <VoxelBlock position={[0, 0, 0]} scale={[0.58, 0.42, 0.08]} color={frame.color} radius={0.025} castShadow />
          <VoxelBlock position={[0, 0, 0.055]} scale={[0.43, 0.29, 0.04]} color={frame.inner} radius={0.018} />
          <HeartVoxel position={[0.12, 0.03, 0.09]} scale={0.052} color={colors.rose} />
        </group>
      ))}
      <VoxelWindow position={[1.55, 1.18, -1.62]} />
    </group>
  );
}

function VoxelWindow({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <VoxelBlock position={[0, 0, 0]} scale={[0.92, 0.58, 0.08]} color="#fff8fc" radius={0.035} castShadow />
      <VoxelBlock position={[0, 0, 0.05]} scale={[0.76, 0.42, 0.04]} color="#ccefff" radius={0.025} />
      <VoxelBlock position={[0, 0, 0.08]} scale={[0.05, 0.44, 0.035]} color="#ffffff" radius={0.01} />
      <VoxelBlock position={[0, 0, 0.085]} scale={[0.78, 0.05, 0.035]} color="#ffffff" radius={0.01} />
    </group>
  );
}

function ToyCorner() {
  return (
    <group position={[1.25, 0.38, 0.58]}>
      <VoxelBlock position={[0.48, 0.18, -0.1]} scale={[0.58, 0.36, 0.46]} color="#ffc1d8" radius={0.05} castShadow />
      <VoxelBlock position={[0.48, 0.47, -0.1]} scale={[0.5, 0.14, 0.4]} color="#fff5fb" radius={0.04} castShadow />
      <VoxelPlush position={[-0.34, 0, 0.1]} color="#fff7f0" bowColor="#ff5fa6" />
      <VoxelPlush position={[0.1, 0, 0.38]} color="#e8ddff" bowColor="#ffc24b" small />
      <VoxelPlush position={[0.54, -0.02, 0.32]} color="#fff1c9" bowColor="#bdf2dd" small />
      <BalloonCluster position={[0.92, 0.14, 0.36]} />
    </group>
  );
}

function VoxelPlush({ position, color, bowColor, small = false }: { position: Vec3; color: string; bowColor: string; small?: boolean }) {
  const s = small ? 0.78 : 1;

  return (
    <group position={position} scale={s}>
      <mesh castShadow position={[0, 0.23, 0]}>
        <sphereGeometry args={[0.18, 18, 12]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      <mesh castShadow position={[0, 0.48, 0]}>
        <sphereGeometry args={[0.21, 18, 12]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      <VoxelBlock position={[-0.13, 0.65, 0]} scale={[0.1, 0.14, 0.09]} color={color} radius={0.03} castShadow />
      <VoxelBlock position={[0.13, 0.65, 0]} scale={[0.1, 0.14, 0.09]} color={color} radius={0.03} castShadow />
      <VoxelBlock position={[-0.07, 0.5, 0.18]} scale={[0.035, 0.035, 0.02]} color={colors.ink} radius={0.01} />
      <VoxelBlock position={[0.07, 0.5, 0.18]} scale={[0.035, 0.035, 0.02]} color={colors.ink} radius={0.01} />
      <Bow position={[0.13, 0.6, 0.16]} scale={0.13} color={bowColor} />
    </group>
  );
}

function FlowersAndBooks() {
  return (
    <group>
      <SideTable position={[0.55, 0.42, -0.54]} />
      <FlowerPot position={[0.58, 0.86, -0.55]} />
      <KawaiiLamp position={[0.08, 0.78, -0.54]} />
      <VoxelBlock position={[1.65, 0.45, -1.25]} scale={[0.62, 0.12, 0.36]} color={colors.lavender} radius={0.025} castShadow />
      <VoxelBlock position={[1.66, 0.58, -1.25]} scale={[0.55, 0.1, 0.32]} color={colors.mint} radius={0.025} castShadow />
      <VoxelBlock position={[1.66, 0.7, -1.25]} scale={[0.48, 0.1, 0.3]} color={colors.lemon} radius={0.025} castShadow />
      <FlowerPot position={[-1.95, 0.36, 0.9]} />
      <FlowerPot position={[2.05, 0.36, 0.94]} />
    </group>
  );
}

function KawaiiRoomCharms() {
  const garland = [
    { position: [-1.65, 2.5, 1.6] as Vec3, kind: 'heart', color: '#ff78ad' },
    { position: [-1.1, 2.58, 1.6] as Vec3, kind: 'star', color: colors.lemon },
    { position: [-0.55, 2.5, 1.6] as Vec3, kind: 'heart', color: '#ffc1dc' },
    { position: [0, 2.58, 1.6] as Vec3, kind: 'star', color: colors.mint },
    { position: [0.55, 2.5, 1.6] as Vec3, kind: 'heart', color: '#ff78ad' },
    { position: [1.1, 2.58, 1.6] as Vec3, kind: 'star', color: colors.lemon },
    { position: [1.65, 2.5, 1.6] as Vec3, kind: 'heart', color: '#ffc1dc' }
  ];

  return (
    <group>
      {garland.map((item, index) =>
        item.kind === 'heart' ? (
          <HeartVoxel key={index} position={item.position} scale={0.06} color={item.color} />
        ) : (
          <StarCharm key={index} position={item.position} scale={0.11} color={item.color} />
        )
      )}
      <Bow position={[-2.05, 2.66, 1.58]} scale={0.2} color="#ff78ad" />
      <Bow position={[2.05, 2.66, 1.58]} scale={0.2} color="#ff78ad" />
      <StarCharm position={[-1.92, 1.18, 1.16]} scale={0.1} color={colors.lemon} />
      <StarCharm position={[1.95, 1.28, 1.08]} scale={0.1} color={colors.mint} />
      <HeartVoxel position={[0.78, 0.48, 1.34]} scale={0.075} color="#ff78ad" />
      <HeartVoxel position={[-0.72, 0.5, 1.28]} scale={0.07} color="#ffc1dc" />
    </group>
  );
}

function KawaiiLamp({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <VoxelBlock position={[0, 0.11, 0]} scale={[0.08, 0.22, 0.08]} color="#f3b86c" radius={0.02} castShadow />
      <mesh castShadow position={[0, 0.28, 0]}>
        <sphereGeometry args={[0.16, 18, 12]} />
        <meshStandardMaterial color="#fff3b8" emissive="#ffd76a" emissiveIntensity={0.35} roughness={0.5} />
      </mesh>
      <VoxelBlock position={[0, 0.42, 0.03]} scale={[0.22, 0.08, 0.08]} color="#ff8abb" radius={0.025} castShadow />
      <VoxelBlock position={[-0.09, 0.5, 0.03]} scale={[0.09, 0.09, 0.06]} color="#fff3b8" radius={0.02} castShadow />
      <VoxelBlock position={[0.09, 0.5, 0.03]} scale={[0.09, 0.09, 0.06]} color="#fff3b8" radius={0.02} castShadow />
    </group>
  );
}

function SideTable({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <VoxelBlock position={[0, 0.18, 0]} scale={[0.62, 0.12, 0.48]} color={colors.wood} radius={0.035} castShadow />
      {[
        [-0.24, 0, -0.17],
        [0.24, 0, -0.17],
        [-0.24, 0, 0.17],
        [0.24, 0, 0.17]
      ].map(([x, y, z]) => (
        <VoxelBlock key={`${x}-${z}`} position={[x, y, z]} scale={[0.06, 0.34, 0.06]} color="#c98e63" radius={0.018} castShadow />
      ))}
    </group>
  );
}

function FlowerPot({ position }: { position: Vec3 }) {
  const flowers = [
    { x: -0.12, y: 0.26, color: colors.rose },
    { x: 0.02, y: 0.36, color: colors.lemon },
    { x: 0.14, y: 0.28, color: colors.mint }
  ];

  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.13, 0.17, 0.22, 12]} />
        <meshStandardMaterial color="#efa884" roughness={0.76} />
      </mesh>
      {flowers.map((flower) => (
        <group key={`${flower.x}-${flower.color}`} position={[flower.x, flower.y, 0]}>
          <VoxelBlock position={[0, -0.08, 0]} scale={[0.025, 0.22, 0.025]} color="#72bd78" radius={0.006} />
          <mesh castShadow>
            <sphereGeometry args={[0.055, 12, 8]} />
            <meshStandardMaterial color={flower.color} roughness={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BalloonCluster({ position }: { position: Vec3 }) {
  const balloons = [
    { position: [-0.16, 0.66, 0] as Vec3, color: '#ff8abb' },
    { position: [0.08, 0.86, 0.02] as Vec3, color: '#fff0a4' },
    { position: [0.27, 0.62, -0.02] as Vec3, color: '#c9f4e2' }
  ];

  return (
    <group position={position}>
      {balloons.map((balloon) => (
        <group key={balloon.color} position={balloon.position}>
          <mesh castShadow>
            <sphereGeometry args={[0.15, 18, 12]} />
            <meshStandardMaterial color={balloon.color} roughness={0.46} />
          </mesh>
          <VoxelBlock position={[0, -0.32, 0]} scale={[0.012, 0.48, 0.012]} color="#ffffff" radius={0.004} />
        </group>
      ))}
    </group>
  );
}

function FairyLightString({ nightMode }: SceneProps) {
  const bulbs = useMemo(
    () =>
      Array.from({ length: 15 }, (_, index) => {
        const t = index / 14;
        return {
          position: [-1.9 + t * 3.8, 2.42 + Math.sin(t * Math.PI) * 0.28, -1.55] as Vec3,
          color: index % 3 === 0 ? colors.lemon : index % 3 === 1 ? '#ffc1dc' : colors.mint
        };
      }),
    []
  );

  return (
    <group>
      {bulbs.map((bulb, index) => (
        <group key={index} position={bulb.position}>
          <mesh>
            <sphereGeometry args={[0.045, 12, 8]} />
            <meshStandardMaterial color={bulb.color} emissive={bulb.color} emissiveIntensity={nightMode ? 1.85 : 0.22} roughness={0.45} />
          </mesh>
          {nightMode && index % 4 === 0 ? <pointLight color={bulb.color} intensity={0.24} distance={1.6} /> : null}
        </group>
      ))}
    </group>
  );
}

function CloudIsland() {
  const puffs = [
    [-1.7, 0, 0, 0.95],
    [-0.82, 0.14, 0.25, 1.08],
    [0.18, 0.02, 0.04, 1.25],
    [1.28, 0.05, 0.22, 1.0],
    [2.0, -0.03, -0.12, 0.74],
    [-0.18, -0.02, -0.7, 0.92],
    [0.9, -0.06, -0.72, 0.78]
  ] as const;

  return (
    <group position={[0, 0, 0.15]} scale={[1.08, 1, 1.06]}>
      {puffs.map(([x, y, z, radius], index) => (
        <mesh key={index} castShadow receiveShadow position={[x, y, z]} scale={[1.35, 0.38, 1]}>
          <sphereGeometry args={[radius, 24, 14]} />
          <meshStandardMaterial color="#fff8fd" roughness={0.86} />
        </mesh>
      ))}
      <VoxelBlock position={[0, 0.24, 0]} scale={[5.05, 0.18, 3.72]} color="rgba(255,255,255,1)" radius={0.1} receiveShadow />
    </group>
  );
}

function FloatingTitle() {
  return (
    <Float speed={1.08} rotationIntensity={0.025} floatIntensity={0.15}>
      <Billboard position={[0, 4.52, 0.35]}>
        <Text
          anchorX="center"
          anchorY="middle"
          fontSize={0.28}
          maxWidth={5.5}
          textAlign="center"
          outlineWidth={0.016}
          outlineColor="#fff8fb"
          color={colors.rose}
        >
          Happy Children's Day ❤️
        </Text>
      </Billboard>
      <Billboard position={[0, 4.08, 0.35]}>
        <Text
          anchorX="center"
          anchorY="middle"
          fontSize={0.14}
          maxWidth={4.9}
          lineHeight={1.18}
          textAlign="center"
          outlineWidth={0.008}
          outlineColor="#fff8fb"
          color="#9c4569"
        >
          {'Chúc công chúa nhỏ 1/6 thật nhiều nụ cười,\nluôn được yêu thương và mơ những giấc mơ ngọt ngào.'}
        </Text>
      </Billboard>
    </Float>
  );
}

function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        x: Math.sin(index * 1.42) * 3.25,
        y: 1.2 + (index % 6) * 0.42,
        z: Math.cos(index * 1.71) * 2.3,
        phase: index * 0.64,
        scale: 0.07 + (index % 4) * 0.018
      })),
    []
  );

  return (
    <group>
      {hearts.map((heart, index) => (
        <AnimatedHeart key={index} {...heart} />
      ))}
    </group>
  );
}

function AnimatedHeart({ x, y, z, phase, scale }: { x: number; y: number; z: number; phase: number; scale: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useHeartGeometry();

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime + phase;
    ref.current.position.set(x + Math.sin(t * 0.54) * 0.16, y + Math.sin(t * 0.86) * 0.12, z + Math.cos(t * 0.4) * 0.08);
    ref.current.rotation.set(0.1, t * 0.35, Math.sin(t) * 0.16);
  });

  return (
    <mesh ref={ref} geometry={geometry} scale={scale}>
      <meshStandardMaterial color="#ff78ad" roughness={0.56} />
    </mesh>
  );
}

function MagicPetals() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const petals = useMemo(
    () =>
      Array.from({ length: 46 }, (_, index) => ({
        x: ((index * 1.37) % 6.2) - 3.1,
        y: 0.7 + ((index * 0.73) % 4.2),
        z: ((index * 1.91) % 4.8) - 2.4,
        speed: 0.16 + (index % 5) * 0.035,
        phase: index * 0.43,
        scale: 0.72 + (index % 4) * 0.12
      })),
    []
  );

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime;
    petals.forEach((petal, index) => {
      const y = 4.8 - ((t * petal.speed + petal.phase) % 4.8);
      dummy.position.set(petal.x + Math.sin(t * 0.52 + petal.phase) * 0.34, y, petal.z + Math.cos(t * 0.47 + petal.phase) * 0.22);
      dummy.rotation.set(t * 0.5 + petal.phase, t * 0.28, Math.sin(t + petal.phase) * 0.65);
      dummy.scale.setScalar(petal.scale);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, petals.length]} frustumCulled={false}>
      <planeGeometry args={[0.065, 0.032]} />
      <meshStandardMaterial color="#ffd4e4" side={THREE.DoubleSide} roughness={0.64} transparent opacity={0.86} />
    </instancedMesh>
  );
}

function PastelClouds({ nightMode }: SceneProps) {
  return (
    <group>
      <SkyCloud position={[-4.7, 3.55, -4.2]} speed={0.07} nightMode={nightMode} />
      <SkyCloud position={[4.3, 3.0, -4.0]} speed={-0.055} nightMode={nightMode} />
      <SkyCloud position={[0.8, 4.35, -5.4]} speed={0.05} nightMode={nightMode} />
    </group>
  );
}

function SkyCloud({ position, speed, nightMode }: { position: Vec3; speed: number; nightMode: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const puffs = [
    [-0.48, 0, 0, 0.38],
    [-0.14, 0.12, 0.02, 0.48],
    [0.28, 0.03, 0, 0.4],
    [0.6, -0.02, 0, 0.28]
  ] as const;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 0.34;
    ref.current.position.y = position[1] + Math.cos(clock.elapsedTime * Math.abs(speed) * 1.4) * 0.05;
  });

  return (
    <group ref={ref} position={position}>
      {puffs.map(([x, y, z, radius], index) => (
        <mesh key={index} position={[x, y, z]}>
          <sphereGeometry args={[radius, 18, 12]} />
          <meshStandardMaterial color={nightMode ? '#675182' : '#fff8fd'} transparent opacity={nightMode ? 0.72 : 0.9} roughness={0.92} />
        </mesh>
      ))}
    </group>
  );
}

function MoonPillow({ position }: { position: Vec3 }) {
  return (
    <group position={position} rotation={[0.08, 0.1, -0.08]}>
      <mesh castShadow scale={[0.78, 1, 0.28]}>
        <sphereGeometry args={[0.18, 18, 12]} />
        <meshStandardMaterial color="#fff4bd" roughness={0.72} />
      </mesh>
      <mesh position={[0.07, 0.02, 0.012]} scale={[0.72, 0.92, 0.3]}>
        <sphereGeometry args={[0.16, 18, 12]} />
        <meshStandardMaterial color="#ffd6e5" roughness={0.72} />
      </mesh>
    </group>
  );
}

function HeartVoxel({ position, scale, color }: { position: Vec3; scale: number; color: string }) {
  const geometry = useHeartGeometry();
  return (
    <mesh castShadow position={position} scale={scale} geometry={geometry} rotation={[0.08, 0, 0]}>
      <meshStandardMaterial color={color} roughness={0.64} />
    </mesh>
  );
}

function StarCharm({ position, scale, color }: { position: Vec3; scale: number; color: string }) {
  const geometry = useStarGeometry();

  return (
    <mesh castShadow position={position} scale={scale} geometry={geometry} rotation={[0, 0.15, 0.12]}>
      <meshStandardMaterial color={color} roughness={0.58} emissive={color} emissiveIntensity={0.06} />
    </mesh>
  );
}

function Bow({ position, scale, color = colors.rose }: { position: Vec3; scale: number; color?: string }) {
  return (
    <group position={position} scale={scale}>
      <VoxelBlock position={[-0.12, 0, 0]} scale={[0.2, 0.14, 0.1]} color={color} radius={0.03} castShadow />
      <VoxelBlock position={[0.12, 0, 0]} scale={[0.2, 0.14, 0.1]} color={color} radius={0.03} castShadow />
      <VoxelBlock position={[0, 0, 0.02]} scale={[0.09, 0.09, 0.08]} color="#ff2f86" radius={0.02} castShadow />
    </group>
  );
}

function VoxelBlock({
  position,
  scale,
  color,
  radius = 0.035,
  castShadow = false,
  receiveShadow = false
}: {
  position: Vec3;
  scale: Vec3;
  color: string;
  radius?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  return (
    <RoundedBox args={scale} radius={radius} smoothness={3} position={position} castShadow={castShadow} receiveShadow={receiveShadow}>
      <meshStandardMaterial color={color} roughness={0.72} metalness={0.01} />
    </RoundedBox>
  );
}

function useHeartGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.25);
    shape.bezierCurveTo(-0.55, -0.58, -1, 0.04, -0.5, 0.45);
    shape.bezierCurveTo(-0.24, 0.66, 0, 0.44, 0, 0.24);
    shape.bezierCurveTo(0, 0.44, 0.24, 0.66, 0.5, 0.45);
    shape.bezierCurveTo(1, 0.04, 0.55, -0.58, 0, -0.25);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSize: 0.025,
      bevelThickness: 0.025,
      bevelSegments: 2,
      curveSegments: 12
    });
    geometry.center();
    return geometry;
  }, []);
}

function useStarGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    const points = 5;
    for (let i = 0; i < points * 2; i += 1) {
      const radius = i % 2 === 0 ? 0.42 : 0.2;
      const angle = -Math.PI / 2 + (i * Math.PI) / points;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) {
        shape.moveTo(x, y);
      } else {
        shape.lineTo(x, y);
      }
    }
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSize: 0.018,
      bevelThickness: 0.018,
      bevelSegments: 2,
      curveSegments: 2
    });
    geometry.center();
    return geometry;
  }, []);
}

const Float = memo(function FloatWrapper({
  children,
  speed,
  rotationIntensity,
  floatIntensity
}: {
  children: ReactNode;
  speed: number;
  rotationIntensity: number;
  floatIntensity: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed;
    ref.current.position.y = Math.sin(t) * floatIntensity;
    ref.current.rotation.z = Math.sin(t * 0.72) * rotationIntensity;
  });

  return <group ref={ref}>{children}</group>;
});
