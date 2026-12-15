import { createRef, Suspense, useMemo, useRef } from "react";
import { Canvas, createPortal, useFrame } from "@react-three/fiber";
import { Decal, Float, OrbitControls, useTexture } from "@react-three/drei";
import { useInView } from "framer-motion";
import { PerspectiveCamera, Scene } from "three";

const Ball = ({ icon }) => {
  const decal = useTexture(icon);

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#fff8eb'
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const SkillViews = ({ views }) => {
  useFrame(({ gl, size }) => {
    gl.setScissorTest(false);
    gl.clear();
    gl.setScissorTest(true);

    for (const { track, scene, camera } of views) {
      const tile = track.current;
      if (!tile) continue;

      // The grid is the offset parent and also defines the canvas bounds.
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = tile;
      const bottom = size.height - offsetTop - offsetHeight;
      gl.setViewport(offsetLeft, bottom, offsetWidth, offsetHeight);
      gl.setScissor(offsetLeft, bottom, offsetWidth, offsetHeight);
      gl.render(scene, camera);
    }

    gl.setScissorTest(false);
    gl.setViewport(0, 0, size.width, size.height);
  }, 1);

  return views.map(({ name, icon, track, scene, camera }) => (
    <Suspense key={name} fallback={null}>
      {createPortal(
        <>
          <OrbitControls camera={camera} domElement={track.current} enableZoom={false} />
          <Ball icon={icon} />
        </>,
        scene
      )}
    </Suspense>
  ));
};

const BallCanvas = ({ technologies }) => {
  const gridRef = useRef(null);
  const inView = useInView(gridRef, { margin: "100px" });
  const views = useMemo(
    () =>
      technologies.map((skill) => {
        const camera = new PerspectiveCamera(75, 1, 0.1, 1000);
        camera.position.z = 5;
        return { ...skill, track: createRef(), scene: new Scene(), camera };
      }),
    [technologies]
  );

  return (
    <div ref={gridRef} className='relative flex flex-row flex-wrap justify-center gap-10'>
      {views.map(({ name, track }) => (
        <div
          className='relative w-28 h-28'
          key={name}
          ref={track}
          role='img'
          aria-label={name}
          title={name}
        />
      ))}
      <div className='absolute inset-0 pointer-events-none' aria-hidden='true'>
        <Canvas dpr={[1, 2]} resize={{ scroll: false }} frameloop={inView ? "always" : "never"}>
          <SkillViews views={views} />
        </Canvas>
      </div>
    </div>
  );
};

export default BallCanvas;
