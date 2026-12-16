"use client";
import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import * as THREE from "three";

interface EarthProps {
  scale?: number;
  glowColor?: string;
}

const Earth = forwardRef(function Earth(
  { scale = 2.5, glowColor = "#3daaff" }: EarthProps,
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const earthRef = useRef<THREE.Mesh | null>(null);

  useImperativeHandle(ref, () => ({
    getMesh: () => earthRef.current,
  }));

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = scale * 2;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(
      canvasRef.current.clientWidth,
      canvasRef.current.clientHeight
    );
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    // Textures
    const loader = new THREE.TextureLoader();
    const earthDay = loader.load("/earthmap1k.jpg");
    const earthBump = loader.load("/earthbump1k.jpg");
    const earthSpec = loader.load("/earthspec1k.jpg");
    const earthNight = loader.load("/earthlights.jpg");
    const earthClouds = loader.load("/earthclouds.jpg");

    // Earth Material + Glow
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthDay,
      bumpMap: earthBump,
      bumpScale: 0.05,
      specularMap: earthSpec,
      specular: new THREE.Color("grey"),
      shininess: 15,
      emissiveMap: earthNight,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.6,
    });

    earthMaterial.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        `#include <dithering_fragment>`,
        `
          #include <dithering_fragment>
          float glow = 1.0 - dot(normalize(vNormal), vec3(0.0,0.0,1.0));
          glow = pow(glow, 3.5);
          gl_FragColor.rgb += vec3(${new THREE.Color(glowColor).r.toFixed(
            3
          )}, ${new THREE.Color(glowColor).g.toFixed(
          3
        )}, ${new THREE.Color(glowColor).b.toFixed(3)}) * glow;
        `
      );
    };

    // Earth Sphere
    const earthGeometry = new THREE.SphereGeometry(scale, 84, 84);
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);
    earthRef.current = earth;

    // Clouds
    const cloudGeometry = new THREE.SphereGeometry(scale * 1.01, 64, 64);
    const cloudMaterial = new THREE.MeshPhongMaterial({
      map: earthClouds,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
    scene.add(clouds);

    // Stars Inside Earth
    const starCount = 500;
    const starVertices: number[] = [];
    for (let i = 0; i < starCount; i++) {
      const r = Math.random() * scale * 0.95;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      starVertices.push(x, y, z);
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starVertices, 3)
    );
    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.03,
      transparent: true,
      opacity: 0.9,
    });
    const innerStars = new THREE.Points(starGeometry, starMaterial);
    scene.add(innerStars);

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);
      earth.rotation.y += 0.0018;
      clouds.rotation.y += 0.002;
      starMaterial.opacity = 0.7 + Math.sin(Date.now() * 0.002) * 0.3;
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const handleResize = () => {
      if (!canvasRef.current) return;
      camera.aspect =
        canvasRef.current.clientWidth / canvasRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        canvasRef.current.clientWidth,
        canvasRef.current.clientHeight
      );
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [scale, glowColor]);

  return (
    <canvas ref={canvasRef} className="w-full h-full aspect-square mt-1 " />
  );
});

export default Earth;
