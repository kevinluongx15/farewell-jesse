import { useLoader } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { useMemo } from "react";
import { Group, Box3, Vector3 } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type CakeProps = ThreeElements["group"];

export function Cake({ children, ...groupProps }: CakeProps) {
  const cake = useLoader(GLTFLoader, "/cake.glb");

  const cakeGroup = useMemo<Group | null>(() => {
    if (!cake.scene) return null;

    const group = new Group();

    const cakeClone = cake.scene.clone(true);

    // Auto-scale to a reasonable size
    const box = new Box3().setFromObject(cakeClone);
    const size = new Vector3();
    const center = new Vector3();
    box.getSize(size);
    box.getCenter(center);

    cakeClone.position.sub(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    cakeClone.scale.setScalar(2.8 / maxDim);

    cakeClone.position.set(0, 0, 0);

    group.add(cakeClone);

    return group;
  }, [cake.scene]);

  if (!cakeGroup) return null;

  return (
    <group {...groupProps}>
      <primitive object={cakeGroup} />
      {children}
    </group>
  );
}
