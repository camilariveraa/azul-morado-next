import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import robotModel from "@/assets/bit-robot.glb.asset.json";
import robotPoster from "@/assets/bit-robot.webp.asset.json";

// El modelo trae accesorios opcionales (chaqueta, taza, teclado, etc.); aquí se muestra el robot base
const HIDDEN_PARTS = ["Skin__"];

/**
 * Muestra la foto del robot de inmediato y, cuando el navegador está libre,
 * carga el modelo 3D encima. Si el 3D falla, la foto se queda.
 */
export const RobotViewer = ({ className }: { className?: string }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      try {
        const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.85;

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

        scene.environmentIntensity = 0.55;

        const key = new THREE.DirectionalLight(0xffffff, 1.3);
        key.position.set(3, 5, 4);
        const rim = new THREE.DirectionalLight(0x8377ec, 3);
        rim.position.set(-4, 3, -3);
        const fill = new THREE.DirectionalLight(0x489bff, 1.2);
        fill.position.set(-3, 1, 4);
        scene.add(key, rim, fill);

        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

        const gltf = await new GLTFLoader().loadAsync(robotModel.url);
        if (disposed) {
          renderer.dispose();
          return;
        }
        const robot = gltf.scene;
        robot.traverse((node: { name: string; visible: boolean }) => {
          if (HIDDEN_PARTS.some((part) => node.name.includes(part))) node.visible = false;
        });

        const box = new THREE.Box3().setFromObject(robot);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        robot.position.sub(center);
        const pivot = new THREE.Group();
        pivot.add(robot);
        scene.add(pivot);

        const fitHeight = size.y * 1.15;
        const distance = fitHeight / 2 / Math.tan((camera.fov * Math.PI) / 360);
        camera.position.set(0, size.y * 0.12, distance);
        camera.lookAt(0, 0, 0);

        const resize = () => {
          const { clientWidth, clientHeight } = mount;
          if (!clientWidth || !clientHeight) return;
          renderer.setSize(clientWidth, clientHeight, false);
          camera.aspect = clientWidth / clientHeight;
          // En pantallas angostas se aleja para que el robot quepa a lo ancho
          const fitWidth = (size.x * 1.25) / camera.aspect;
          const d = Math.max(fitHeight, fitWidth) / 2 / Math.tan((camera.fov * Math.PI) / 360);
          camera.position.z = d;
          camera.updateProjectionMatrix();
        };

        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        mount.appendChild(renderer.domElement);
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(mount);

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const baseAngle = -0.35;
        let frame = 0;
        const render = (time: number) => {
          pivot.rotation.y = still ? baseAngle : baseAngle + Math.sin(time / 2200) * 0.45;
          renderer.render(scene, camera);
          if (!still) frame = requestAnimationFrame(render);
        };
        frame = requestAnimationFrame(render);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch (error) {
        console.warn("No se pudo cargar el robot en 3D; se muestra la imagen.", error);
      }
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => void start(), { timeout: 2500 })
      : window.setTimeout(() => void start(), 800);

    return () => {
      disposed = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup();
    };
  }, []);

  return (
    <div className={cn("relative", className)}>
      <img
        src={robotPoster.url}
        alt="Bit, el robot de Next, saludando"
        width={960}
        height={1200}
        {...{ fetchpriority: "high" }}
        decoding="async"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          ready ? "opacity-0" : "opacity-100",
        )}
      />
      <div
        ref={mountRef}
        aria-hidden="true"
        data-testid="robot-3d"
        data-ready={ready}
        className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
};
