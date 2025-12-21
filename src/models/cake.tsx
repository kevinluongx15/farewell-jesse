import { useLoader } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { useMemo } from "react";
import { Group, Box3, Vector3 } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type CakeProps = ThreeElements["group"];

export function Cake({ children, ...groupProps }: CakeProps) {
  const tulips = useLoader(GLTFLoader, "/flowers/tulips.glb");
  const flowers = useLoader(GLTFLoader, "/flowers/bouquet.glb");
  const flowers2 = useLoader(GLTFLoader, "/flowers/bouquet2.glb");
  const mixflowers = useLoader(GLTFLoader, "/flowers/lilies.glb");
  const duck = useLoader(GLTFLoader, "/duck_plush.glb"); // 🦆 NEW

  const bouquet = useMemo<Group | null>(() => {
    if (
      !tulips.scene ||
      !flowers.scene ||
      !flowers2.scene ||
      !mixflowers.scene ||
      !duck.scene
    )
      return null;

    const group = new Group();

    const tulipClone = tulips.scene.clone(true);
    tulipClone.scale.setScalar(0.022);
    tulipClone.position.set(-1.8, 0, -1);

    const flowerClone = flowers.scene.clone(true);
    flowerClone.scale.setScalar(3);
    flowerClone.position.set(0, 0, 0.03);

    const flowerClone2 = flowers2.scene.clone(true);
    flowerClone2.scale.setScalar(3.2);
    flowerClone2.position.set(0, 0.5, -1.5);
    flowerClone2.rotation.set(0, Math.PI / 3.8, 0);

    // --- LILIES: auto-scale ---
    const vaseClone = mixflowers.scene.clone(true);

    const box = new Box3().setFromObject(vaseClone);
    const size = new Vector3();
    const center = new Vector3();
    box.getSize(size);
    box.getCenter(center);

    vaseClone.position.sub(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    vaseClone.scale.setScalar(3.7 / maxDim);

    vaseClone.position.set(-6, -0.7, 1);
    vaseClone.rotation.set(0, 0, 0);

    // --- DUCK PLUSH: auto-scale (same pattern) ---
    const duckClone = duck.scene.clone(true);

    const boxD = new Box3().setFromObject(duckClone);
    const sizeD = new Vector3();
    const centerD = new Vector3();
    boxD.getSize(sizeD);
    boxD.getCenter(centerD);

    duckClone.position.sub(centerD);

    const maxDimD = Math.max(sizeD.x, sizeD.y, sizeD.z) || 1;
    duckClone.scale.setScalar(1.5 / maxDimD); // plush-sized

    duckClone.position.set(0.05, 0.07, 1.6); // cute placement
    duckClone.rotation.set(0, Math.PI / 1.6, 0);

    group.add(
      tulipClone,
      flowerClone,
      flowerClone2,
      vaseClone,
      duckClone
    );

    return group;
  }, [
    tulips.scene,
    flowers.scene,
    flowers2.scene,
    mixflowers.scene,
    duck.scene,
  ]);

  if (!bouquet) return null;

  return (
    <group {...groupProps}>
      <primitive object={bouquet} />
      {children}
    </group>
  );
}
