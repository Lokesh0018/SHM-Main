import { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NAVY = '#0B2545';
const CYAN = '#00A8E8';
const MESH_RADIUS = 84;
const LAT_STEP_DEG = 9; // globe dots sit on latitude rows this far apart
const DOT_SPACING = 6.4; // arc distance between neighbouring dots on a row (world units)
const ACCENT_EVERY = 23; // every Nth dot becomes a cyan accent dot
// Where the round badge sits in the original 1278×1230 logo (measured): centre + radius in px.
// Scaled at runtime to the texture's real size (we load the 512px /logo-512.webp).
// The texture is cropped to a square around it so the badge maps onto the circle undistorted,
// without the image's dark corners. Radius is kept just inside the badge edge.
const LOGO_BADGE = { cx: 636, cy: 602, r: 553 };
const LOGO_SOURCE_WIDTH = 1278; // width the LOGO_BADGE values were measured at

// ---- Orbits: dotted rings around the logo with planets travelling along them ----
interface OrbitSpec {
  radius: number;
  tiltX: number; // radians; ~PI/2 = seen edge-on
  tiltZ: number;
  speed: number; // radians per second (sign = direction)
  dots: number;
  planets: { size: number; color: string; offset: number; ring?: boolean }[];
}
const ORBITS: OrbitSpec[] = [
  { radius: 100, tiltX: 1.22, tiltZ: 0.32, speed: 0.42, dots: 150, planets: [{ size: 5.2, color: CYAN, offset: 0 }, { size: 3, color: '#7FD6F7', offset: Math.PI }] },
  { radius: 112, tiltX: 1.36, tiltZ: -0.42, speed: -0.3, dots: 170, planets: [{ size: 6.6, color: NAVY, offset: 1.4, ring: true }] },
  { radius: 92, tiltX: 1.05, tiltZ: -1.15, speed: 0.55, dots: 136, planets: [{ size: 3.8, color: '#3FA9DD', offset: 2.6 }] },
];
const TRAIL_LENGTH = 1.5; // radians of orbit lit up behind each planet

/** Soft round sprite so dots render as circles instead of GPU squares. */
function createDotTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  // crisp core with a soft halo
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.42, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---- Ripple shader for the dot sphere ------------------------------------
// A wave front travels across the sphere surface from an origin point, with a
// fainter echo behind it. Dots it passes lift outward, grow and turn cyan.
// The far hemisphere fades via scene fog.
const RIPPLE_SPEED = 0.85; // radians of arc per second
const RIPPLE_CYCLE = 4.6; // radians: the front crosses the sphere (PI) then rests briefly
const INTRO_SECONDS = 1.8; // dots assemble into the sphere, then ripples begin
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const POINTER_RIPPLE_COOLDOWN = 2.2; // seconds between pointer-triggered ripples
const HIT_SPHERE = new THREE.Sphere(new THREE.Vector3(0, 0, 0), MESH_RADIUS);


/** Window event the hero badges fire to ripple the sphere from their side (detail: screen-space x/y/z). */
const HERO_RIPPLE_EVENT = 'hero-sphere-ripple';
const RIPPLE_ORIGINS = [
  new THREE.Vector3(0.35, 0.55, 0.76),
  new THREE.Vector3(-0.6, 0.2, 0.77),
  new THREE.Vector3(0.1, -0.65, 0.75),
  new THREE.Vector3(0.7, -0.1, 0.7)
].map((v) => v.normalize());

const DOT_COLOR = '#06152B'; // deeper than NAVY so the dots read dark

/**
 * Standard PointsMaterial (so sizing, round sprite and fog behave exactly as three intends)
 * with the ripple injected into its built-in shader.
 */
function createRippleDotMaterial(map: THREE.Texture, uniforms: Record<string, THREE.IUniform>) {
  const material = new THREE.PointsMaterial({
    color: DOT_COLOR,
    map,
    size: 2.6,
    sizeAttenuation: true,
    transparent: true,
    alphaTest: 0.05,
    opacity: 1,
    depthWrite: false
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        'void main() {',
        /* glsl */ `uniform float uPhase;
        uniform float uIntro;
        uniform float uTime;
        varying float vIntro;
        varying float vRim;
        varying float vTwinkle;
        uniform vec3 uOrigin;
        varying float vWave;
        float rippleBand(float d) { return exp(-d * d * 12.0); }
        void main() {`
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `#include <begin_vertex>
        vec3 rippleDir = normalize(position);
        // Intro: each dot glides in from 35% further out, sweeping top to bottom with a little jitter
        float introJitter = fract(sin(dot(position.xy, vec2(12.9898, 78.233))) * 43758.5453);
        float introDelay = (0.5 - rippleDir.y * 0.5) * 0.5 + introJitter * 0.12;
        float introT = clamp((uIntro - introDelay) / 0.4, 0.0, 1.0);
        vIntro = 1.0 - pow(1.0 - introT, 3.0);
        // Shimmer: each dot breathes on its own phase
        vTwinkle = 0.82 + 0.28 * sin(uTime * 1.3 + introJitter * 6.2831);
        // Organic size variety: a second hash gives each dot a fixed scale in 0.7–1.35
        float sizeHash = fract(sin(dot(position.yz, vec2(39.3468, 11.135))) * 24634.6345);
        vTwinkle *= 0.7 + sizeHash * 0.65;
        transformed = mix(transformed * 1.35, transformed, vIntro);
        float rippleAng = acos(clamp(dot(rippleDir, uOrigin), -1.0, 1.0));
        float rippleWave = rippleBand(rippleAng - uPhase) + 0.45 * rippleBand(rippleAng - (uPhase - 0.7));
        rippleWave *= 1.0 - smoothstep(2.4, 3.14, uPhase); // dissolve at the far pole
        vWave = clamp(rippleWave, 0.0, 1.0);
        transformed += rippleDir * vWave * 7.0;
        // Rim factor: 0 facing the camera, 1 at the silhouette
        vRim = 1.0 - abs(normalize(normalMatrix * rippleDir).z);`
      )
      .replace(
        '#include <logdepthbuf_vertex>',
        /* glsl */ `gl_PointSize *= (1.0 + vWave * 1.8) * vIntro * vTwinkle;
        #include <logdepthbuf_vertex>`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', /* glsl */ `uniform vec3 uWaveColor;
        varying float vWave;
        varying float vIntro;
        varying float vRim;
        void main() {`)
      .replace(
        'vec4 diffuseColor = vec4( diffuse, opacity );',
        'vec4 diffuseColor = vec4( mix( mix( diffuse, uWaveColor, pow( vRim, 3.0 ) * 0.45 ), uWaveColor, vWave ), opacity * vIntro );'
      );
  };
  return material;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Hero visual: a sphere of evenly spaced dots around the circular SHM logo.
 * The sphere turns slowly and leans toward the pointer, ripples of light travel across it,
 * and its far side fades with depth.
 * The logo and its rings always draw on top, so the mesh never covers the logo text.
 */
export function ParticleGlobe() {
  const rootRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const accentMatRef = useRef<THREE.PointsMaterial>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  // Ripple timeline: start time + origin; auto-advances, or restarts where the pointer touches the sphere
  const ripple = useRef({ start: INTRO_SECONDS, autoIndex: 0, lastPointer: new THREE.Vector2(9, 9), lastTrigger: -Infinity });
  const scratch = useMemo(() => ({ hit: new THREE.Vector3() }), []);
  const pendingRipple = useRef<THREE.Vector3 | null>(null);

  // Badges (or anything else) can request a ripple from a given side of the sphere
  useEffect(() => {
    const onRipple = (e: Event) => {
      const { x, y, z } = (e as CustomEvent<{ x: number; y: number; z: number }>).detail;
      pendingRipple.current = new THREE.Vector3(x, y, z).normalize();
    };
    window.addEventListener(HERO_RIPPLE_EVENT, onRipple);
    return () => window.removeEventListener(HERO_RIPPLE_EVENT, onRipple);
  }, []);
  const arcRef = useRef<THREE.Mesh>(null);
  const arcRef2 = useRef<THREE.Mesh>(null);
  const [logoTexture, setLogoTexture] = useState<THREE.Texture | null>(null);
  const reduceMotion = useMemo(prefersReducedMotion, []);

  const dotTexture = useMemo(() => createDotTexture(), []);

  const rippleUniforms = useMemo(
    () => ({
      uPhase: { value: RIPPLE_CYCLE }, // past the far pole = no visible wave
      uIntro: { value: reduceMotion ? 1 : 0 },
      uTime: { value: 0 },
      uOrigin: { value: RIPPLE_ORIGINS[0].clone() },
      uWaveColor: { value: new THREE.Color(CYAN) }
    }),
    [reduceMotion]
  );
  const dotMaterial = useMemo(() => createRippleDotMaterial(dotTexture, rippleUniforms), [dotTexture, rippleUniforms]);


  // Dotted globe: dots on evenly spaced latitude rows, each row filled at a constant spacing,
  // so the sphere reads like a classic dotted globe (plus a dot at each pole)
  const { vertexGeometry, accentGeometry } = useMemo(() => {
    const pts: number[] = [0, MESH_RADIUS, 0, 0, -MESH_RADIUS, 0];
    for (let lat = -90 + LAT_STEP_DEG; lat < 90; lat += LAT_STEP_DEG) {
      const phi = THREE.MathUtils.degToRad(lat);
      const ringR = Math.cos(phi) * MESH_RADIUS;
      const y = Math.sin(phi) * MESH_RADIUS;
      const count = Math.max(6, Math.round((2 * Math.PI * ringR) / DOT_SPACING));
      const phase = (lat / LAT_STEP_DEG) % 2 ? Math.PI / count : 0; // stagger alternate rows
      for (let i = 0; i < count; i++) {
        const th = phase + (i / count) * Math.PI * 2;
        pts.push(Math.cos(th) * ringR, y, Math.sin(th) * ringR);
      }
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));

    const accents: number[] = [];
    for (let i = 0; i < pts.length / 3; i += ACCENT_EVERY) {
      accents.push(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2]);
    }
    const accent = new THREE.BufferGeometry();
    accent.setAttribute('position', new THREE.Float32BufferAttribute(accents, 3));

    return { vertexGeometry: merged, accentGeometry: accent };
  }, []);

  // Orbit rings: dots on a circle, with a colour attribute the frame loop lights up behind each planet
  const orbitData = useMemo(
    () =>
      ORBITS.map((o) => {
        const pos = new Float32Array(o.dots * 3);
        const col = new Float32Array(o.dots * 3);
        for (let i = 0; i < o.dots; i++) {
          const th = (i / o.dots) * Math.PI * 2;
          pos[i * 3] = Math.cos(th) * o.radius;
          pos[i * 3 + 1] = 0;
          pos[i * 3 + 2] = Math.sin(th) * o.radius;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        return { spec: o, geo };
      }),
    []
  );
  const orbitColors = useMemo(() => ({ base: new THREE.Color('#5B7A9C'), lit: new THREE.Color(CYAN), tmp: new THREE.Color() }), []);
  const planetRefs = useRef<(THREE.Group | null)[]>([]);
  const planetWorld = useMemo(() => new THREE.Vector3(), []);

  /** Place planets on their orbits and light the orbit dots trailing behind them. */
  const updateOrbits = (time: number) => {
    let p = 0;
    orbitData.forEach(({ spec, geo }) => {
      const colAttr = geo.getAttribute('color') as THREE.BufferAttribute;
      const angles = spec.planets.map((pl) => pl.offset + time * spec.speed);
      for (let i = 0; i < spec.dots; i++) {
        const th = (i / spec.dots) * Math.PI * 2;
        let glow = 0;
        for (const a of angles) {
          // distance behind the planet along its direction of travel
          let d = (a - th) * Math.sign(spec.speed);
          d = ((d % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          if (d < TRAIL_LENGTH) glow = Math.max(glow, 1 - d / TRAIL_LENGTH);
        }
        orbitColors.tmp.copy(orbitColors.base).lerp(orbitColors.lit, glow * glow);
        colAttr.setXYZ(i, orbitColors.tmp.r, orbitColors.tmp.g, orbitColors.tmp.b);
      }
      colAttr.needsUpdate = true;

      spec.planets.forEach((_, k) => {
        const g = planetRefs.current[p++];
        if (!g) return;
        g.position.set(Math.cos(angles[k]) * spec.radius, 0, Math.sin(angles[k]) * spec.radius);
        // Near side passes over the logo; far side tucks behind it
        g.getWorldPosition(planetWorld);
        const front = planetWorld.z > 0;
        g.traverse((o) => {
          if (o instanceof THREE.Mesh || o instanceof THREE.Sprite) {
            o.renderOrder = front ? 12 : 1;
            (o.material as THREE.Material).depthTest = !front;
          }
        });
      });
    });
  };

  // Asynchronously load the logo texture to avoid Suspense rendering halts
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let loaded: THREE.Texture | null = null;
    loader.load(
      '/logo-512.webp?v=2',
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        // Crop to the badge: square UV window centred on it (flipY: v runs bottom → top)
        const img = texture.image as { width: number; height: number };
        const k = img.width / LOGO_SOURCE_WIDTH; // texture may be a downscaled copy of the original
        const cx = LOGO_BADGE.cx * k, cy = LOGO_BADGE.cy * k, r = LOGO_BADGE.r * k;
        texture.repeat.set((2 * r) / img.width, (2 * r) / img.height);
        texture.offset.set((cx - r) / img.width, 1 - (cy + r) / img.height);
        texture.anisotropy = 8;
        texture.needsUpdate = true;
        loaded = texture;
        setLogoTexture(texture);
      },
      undefined,
      (err) => console.error('Error loading logo texture:', err)
    );
    return () => {
      loaded?.dispose();
    };
  }, []);

  // Explicit WebGL resource disposal on component destruction
  useEffect(() => {
    const root = rootRef.current;
    return () => {
      dotTexture.dispose();
      dotMaterial.dispose();
      vertexGeometry.dispose();
      accentGeometry.dispose();
      orbitData.forEach(({ geo }) => geo.dispose());
      root?.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry?.dispose();
          const mats = Array.isArray(object.material) ? object.material : [object.material];
          mats.forEach((mat) => mat?.dispose());
        }
      });
    };
  }, [dotTexture, dotMaterial, vertexGeometry, accentGeometry, orbitData]);

  const placedStatic = useRef(false);
  useFrame((state) => {
    if (reduceMotion) {
      if (!placedStatic.current) {
        updateOrbits(0);
        placedStatic.current = true;
      }
      return;
    }
    const time = state.clock.getElapsedTime();
    updateOrbits(time);

    rippleUniforms.uTime.value = time;


    // Intro progress (0 → 1 over INTRO_SECONDS)
    const intro = Math.min(time / INTRO_SECONDS, 1);
    rippleUniforms.uIntro.value = intro;
    const introEase = easeOutCubic(Math.min(time / 1.2, 1));

    // Logo settles in from 88%
    if (logoRef.current) {
      logoRef.current.scale.setScalar(0.88 + 0.12 * introEase);
    }

    // Ripple: starts once the dots have assembled
    const rp = ripple.current;
    if (time >= INTRO_SECONDS) {
      // A badge asked for a ripple from its side of the sphere
      if (pendingRipple.current && meshRef.current) {
        scratch.hit.copy(pendingRipple.current).multiplyScalar(MESH_RADIUS);
        meshRef.current.worldToLocal(scratch.hit);
        rippleUniforms.uOrigin.value.copy(scratch.hit).normalize();
        rp.start = time;
        rp.lastTrigger = time;
        pendingRipple.current = null;
      }
      // Pointer moved over the sphere? Start a ripple from the touched point (with cooldown)
      const moved = rp.lastPointer.distanceToSquared(state.pointer) > 1e-6;
      rp.lastPointer.copy(state.pointer);
      if (moved && time - rp.lastTrigger > POINTER_RIPPLE_COOLDOWN && meshRef.current) {
        state.raycaster.setFromCamera(state.pointer, state.camera);
        if (state.raycaster.ray.intersectSphere(HIT_SPHERE, scratch.hit)) {
          meshRef.current.worldToLocal(scratch.hit);
          rippleUniforms.uOrigin.value.copy(scratch.hit).normalize();
          rp.start = time;
          rp.lastTrigger = time;
        }
      }
      // Otherwise auto-advance to the next preset origin when the current ripple finishes
      if ((time - rp.start) * RIPPLE_SPEED > RIPPLE_CYCLE) {
        rp.autoIndex = (rp.autoIndex + 1) % RIPPLE_ORIGINS.length;
        rippleUniforms.uOrigin.value.copy(RIPPLE_ORIGINS[rp.autoIndex]);
        rp.start = time;
      }
      rippleUniforms.uPhase.value = (time - rp.start) * RIPPLE_SPEED;
    }

    // Slow turn + gentle pointer lean, eased
    if (meshRef.current) {
      const targetY = time * 0.08 + state.pointer.x * 0.3;
      const targetX = 0.18 + Math.sin(time * 0.15) * 0.05 - state.pointer.y * 0.2;
      meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.05;
      meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.05;
    }

    // Orbits fade in once the globe has assembled
    if (orbitGroupRef.current) {
      const k = Math.min(Math.max((time - 0.9) / 1.0, 0), 1);
      orbitGroupRef.current.scale.setScalar(0.9 + 0.1 * easeOutCubic(k));
      orbitGroupRef.current.visible = k > 0;
    }

    // Accent dots breathe
    if (accentMatRef.current) {
      accentMatRef.current.opacity = (0.55 + Math.sin(time * 1.6) * 0.35) * Math.min(Math.max((time - 1.0) / 0.8, 0), 1);
    }

    // Pulse the glow rings around the logo
    if (ringRef.current) {
      const scale = 1.0 + Math.sin(time * 1.2) * 0.025;
      ringRef.current.scale.set(scale, scale, 1);
    }
    if (ringRef2.current) {
      const scale = 1.0 + Math.sin(time * 1.2 + 1.2) * 0.04;
      ringRef2.current.scale.set(scale, scale, 1);
    }

    // Orbiting arcs around the logo, counter-rotating
    if (arcRef.current) arcRef.current.rotation.z = -time * 0.45;
    if (arcRef2.current) arcRef2.current.rotation.z = Math.PI + time * 0.3;
  });

  return (
    <group ref={rootRef}>
      {/* ---------- 3D DOT SPHERE ---------- */}
      <group ref={meshRef} rotation={[0.18, 0, 0]}>
        {/* Vertex dots with ripple */}
        <points geometry={vertexGeometry}>
          <primitive object={dotMaterial} attach="material" />
        </points>

        {/* Cyan accent dots */}
        <points geometry={accentGeometry}>
          <pointsMaterial
            ref={accentMatRef}
            color={CYAN}
            map={dotTexture}
            size={3.8}
            sizeAttenuation
            transparent
            alphaTest={0.05}
            opacity={0.85}
            depthWrite={false}
          />
        </points>
      </group>


      {/* ---------- ORBITS + PLANETS ---------- */}
      <group ref={orbitGroupRef} visible={reduceMotion}>
        {(() => {
          let p = 0;
          return orbitData.map(({ spec, geo }, oi) => (
            <group key={oi} rotation={[spec.tiltX, 0, spec.tiltZ]}>
              <points geometry={geo}>
                <pointsMaterial
                  vertexColors
                  map={dotTexture}
                  size={2.6}
                  sizeAttenuation
                  transparent
                  alphaTest={0.05}
                  opacity={0.9}
                  depthWrite={false}
                />
              </points>
              {spec.planets.map((pl, k) => {
                const idx = p++;
                return (
                  <group key={k} ref={(g) => { planetRefs.current[idx] = g; }}>
                    {/* soft halo */}
                    <sprite scale={[pl.size * 4.6, pl.size * 4.6, 1]}>
                      <spriteMaterial map={dotTexture} color={pl.color} transparent opacity={0.35} depthWrite={false} fog={false} toneMapped={false} />
                    </sprite>
                    <mesh>
                      <sphereGeometry args={[pl.size, 24, 24]} />
                      <meshStandardMaterial color={pl.color} emissive={pl.color} emissiveIntensity={0.35} roughness={0.45} metalness={0.1} fog={false} />
                    </mesh>
                    {pl.ring && (
                      <mesh rotation={[Math.PI / 2 - 0.35, 0, 0]}>
                        <ringGeometry args={[pl.size * 1.45, pl.size * 1.85, 48]} />
                        <meshBasicMaterial color={CYAN} transparent opacity={0.75} side={THREE.DoubleSide} depthWrite={false} fog={false} toneMapped={false} />
                      </mesh>
                    )}
                  </group>
                );
              })}
            </group>
          ));
        })()}
      </group>

      {/* ---------- LOGO CORE (always drawn on top of the mesh) ---------- */}
      <group ref={logoRef} renderOrder={10} scale={reduceMotion ? 1 : 0.88}>
        {/* Orbiting arc segments */}
        <mesh ref={arcRef} renderOrder={10}>
          <ringGeometry args={[66, 67.2, 96, 1, 0, Math.PI * 0.55]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.85} side={THREE.DoubleSide} depthTest={false} fog={false} toneMapped={false} />
        </mesh>
        <mesh ref={arcRef2} renderOrder={10}>
          <ringGeometry args={[69.5, 70.1, 96, 1, 0, Math.PI * 0.35]} />
          <meshBasicMaterial color={NAVY} transparent opacity={0.45} side={THREE.DoubleSide} depthTest={false} fog={false} toneMapped={false} />
        </mesh>

        {/* Sharp Dark Navy Border Circle Ring */}
        <mesh renderOrder={10}>
          <ringGeometry args={[55.5, 57, 160]} />
          <meshBasicMaterial color={NAVY} transparent opacity={0.95} side={THREE.DoubleSide} depthTest={false} fog={false} toneMapped={false} />
        </mesh>

        {/* Glow Ring 1 */}
        <mesh ref={ringRef} renderOrder={10}>
          <ringGeometry args={[57.5, 59, 160]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.6} side={THREE.DoubleSide} depthTest={false} fog={false} toneMapped={false} />
        </mesh>

        {/* Glow Ring 2 */}
        <mesh ref={ringRef2} renderOrder={10}>
          <ringGeometry args={[61, 63, 160]} />
          <meshBasicMaterial color={NAVY} transparent opacity={0.3} side={THREE.DoubleSide} depthTest={false} fog={false} toneMapped={false} />
        </mesh>

        {/* 100% Round Circular Logo Mesh */}
        {logoTexture && (
          <mesh renderOrder={11}>
            <circleGeometry args={[56, 160]} />
            <meshBasicMaterial map={logoTexture} transparent depthTest={false} depthWrite={false} side={THREE.DoubleSide} fog={false} toneMapped={false} />
          </mesh>
        )}
      </group>
    </group>
  );
}
