import { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Lat/Long helper to convert geographical coordinates to 3D space
function latLongToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.sin(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.cos(theta)
  );
}

/**
 * 3D Particle Globe.
 * Mathematically generates the globe mesh using particles and animates connecting arcs.
 */
export function ParticleGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const [logoTexture, setLogoTexture] = useState<THREE.Texture | null>(null);
  const particleCount = 1200;
  const radius = 80;

  // Asynchronously load the logo texture to avoid Suspense rendering halts
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      '/logo.png',
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        setLogoTexture(texture);
      },
      undefined,
      (err) => console.error('Error loading logo texture:', err)
    );
  }, []);

  // Explicit WebGL resource disposal on component destruction
  useEffect(() => {
    return () => {
      if (globeRef.current) {
        globeRef.current.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
            if (object.geometry) {
              object.geometry.dispose();
            }
            if (object.material) {
              if (Array.isArray(object.material)) {
                object.material.forEach((mat) => mat.dispose());
              } else {
                object.material.dispose();
              }
            }
          }
        });
      }
    };
  }, []);

  // 1. Fibonacci Sphere Algorithm for uniform particle shell distribution
  const shellPositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      positions[i * 3] = x * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = z * radius;
    }
    return positions;
  }, [particleCount, radius]);

  // 2. Define global server locations (nodes)
  const cities = useMemo(() => [
    { name: 'New York', lat: 40.7128, lon: -74.0060 },
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
    { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
    { name: 'Frankfurt', lat: 50.1109, lon: 8.6821 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
    { name: 'Sao Paulo', lat: -23.5505, lon: -46.6333 },
    { name: 'Cape Town', lat: -33.9249, lon: 18.4241 }
  ], []);

  const cityNodes = useMemo(() => {
    return cities.map(city => ({
      name: city.name,
      vector: latLongToVector3(city.lat, city.lon, radius)
    }));
  }, [cities, radius]);

  // 3. Connect cities with 3D Bezier Arcs
  const connections = useMemo(() => {
    const list = [
      { from: 0, to: 1 }, // NY -> London
      { from: 1, to: 5 }, // London -> Frankfurt
      { from: 5, to: 7 }, // Frankfurt -> Dubai
      { from: 7, to: 4 }, // Dubai -> Mumbai
      { from: 4, to: 6 }, // Mumbai -> Singapore
      { from: 6, to: 2 }, // Singapore -> Tokyo
      { from: 2, to: 3 }, // Tokyo -> Sydney
      { from: 0, to: 8 }, // NY -> Sao Paulo
      { from: 8, to: 9 }, // Sao Paulo -> Cape Town
      { from: 9, to: 7 }, // Cape Town -> Dubai
      { from: 6, to: 3 }  // Singapore -> Sydney
    ];

    return list.map(({ from, to }) => {
      const start = cityNodes[from].vector;
      const end = cityNodes[to].vector;

      // Calculate midpoint and pull it outwards to form an arc curve
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
      const midLength = mid.length();
      const arcHeight = start.distanceTo(end) * 0.28; // Arc height proportional to distance
      mid.normalize().multiplyScalar(midLength + arcHeight);

      // Create a quadratic bezier curve
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const curvePoints = curve.getPoints(50); // Get points along the path

      return {
        points: curvePoints,
        curve: curve,
        speed: 0.15 + Math.random() * 0.1, // Photon animation speed
        offset: Math.random() // Stagger photon start positions
      };
    });
  }, [cityNodes]);

  // Ref list for animated photon meshes
  const photonRefs = useRef<THREE.Mesh[]>([]);

  // 4. Animation loop: auto-rotation + mouse parallax + photon travels
  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Subtle automatic rotation
    const autoRotY = time * 0.05;
    const autoRotX = Math.sin(time * 0.03) * 0.05;

    // Mouse movement interactive offset
    const mouseX = state.pointer.x * 0.25;
    const mouseY = state.pointer.y * 0.15;

    if (globeRef.current) {
      // Smoothly interpolate rotation to mouse positions
      globeRef.current.rotation.y += (mouseX + autoRotY - globeRef.current.rotation.y) * 0.05;
      globeRef.current.rotation.x += (mouseY + autoRotX - globeRef.current.rotation.x) * 0.05;
    }

    // Pulse 3D glow rings around the centered logo mesh
    if (ringRef.current) {
      const scale = 1.0 + Math.sin(time * 2.5) * 0.04;
      ringRef.current.scale.set(scale, scale, 1);
    }
    if (ringRef2.current) {
      const scale = 1.0 + Math.sin(time * 2.5 + 1.2) * 0.06;
      ringRef2.current.scale.set(scale, scale, 1);
    }

    // Animate photons along Bezier paths
    connections.forEach((conn, index) => {
      const mesh = photonRefs.current[index];
      if (mesh) {
        // Calculate progress coordinate [0, 1]
        const progress = (time * conn.speed + conn.offset) % 1;
        const point = conn.curve.getPointAt(progress);
        mesh.position.copy(point);
      }
    });
  });

  return (
    <group>
      {/* 3D Centered Logo Mesh - always faces camera, centered at [0,0,0] */}
      <group position={[0, 0, 0]}>
        {/* Sharp Dark Navy Border Circle Ring */}
        <mesh>
          <ringGeometry args={[55.5, 57, 64]} />
          <meshBasicMaterial color="#0B2545" transparent opacity={0.95} side={THREE.DoubleSide} />
        </mesh>

        {/* Glow Ring 1 */}
        <mesh ref={ringRef}>
          <ringGeometry args={[57.5, 59, 64]} />
          <meshBasicMaterial color="#00A8E8" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
        
        {/* Glow Ring 2 */}
        <mesh ref={ringRef2}>
          <ringGeometry args={[61, 63, 64]} />
          <meshBasicMaterial color="#0B2545" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>

        {/* 100% Round Circular Logo Mesh */}
        {logoTexture && (
          <mesh>
            <circleGeometry args={[56, 64]} />
            <meshBasicMaterial 
              map={logoTexture} 
              transparent={true} 
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}
      </group>

      <group ref={globeRef}>
        {/* A. GLOBE SHELL (1,200 dark navy particle vertices for white background visibility) */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[shellPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#0B2545"
            size={2.2}
            sizeAttenuation={true}
            transparent={true}
            opacity={0.85}
          />
        </points>

        {/* B. SERVER NODES (Glowing rings/spheres at city coordinate vectors) */}
        {cityNodes.map((node, i) => (
          <group key={i} position={node.vector.toArray()}>
            {/* Node Core */}
            <mesh>
              <sphereGeometry args={[1.8, 8, 8]} />
              <meshBasicMaterial color="#00A8E8" transparent opacity={1.0} />
            </mesh>
            {/* Ambient Glow ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[2.0, 3.8, 16]} />
              <meshBasicMaterial color="#0B2545" side={THREE.DoubleSide} transparent opacity={0.65} />
            </mesh>
          </group>
        ))}

        {/* C. CONNECTION ARCS (Network cabling visual links in rich dark navy) */}
        {connections.map((conn, i) => {
          // Convert Vector3 array to float array
          const pointsArray = new Float32Array(conn.points.flatMap(p => p.toArray()));
          return (
            <line key={i}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[pointsArray, 3]}
                />
              </bufferGeometry>
              <lineBasicMaterial
                color="#0B2545"
                transparent={true}
                opacity={0.45}
              />
            </line>
          );
        })}

        {/* D. FLYING PHOTONS (Animated particles traveling along connection lines) */}
        {connections.map((_, i) => (
          <mesh
            key={`photon-${i}`}
            ref={(el) => {
              if (el) photonRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[1.2, 8, 8]} />
            <meshBasicMaterial
              color="#00A8E8"
              transparent={true}
              opacity={1.0}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
