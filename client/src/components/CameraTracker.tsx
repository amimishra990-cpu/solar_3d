import { useThree, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface CameraTrackerProps {
  onCameraUpdate: (position: THREE.Vector3) => void;
}

export function CameraTracker({ onCameraUpdate }: CameraTrackerProps) {
  const { camera } = useThree();
  const lastPositionRef = useRef(new THREE.Vector3());
  const frameCountRef = useRef(0);
  
  useFrame(() => {
    frameCountRef.current++;
    
    if (frameCountRef.current % 10 === 0) {
      const currentPos = camera.position.clone();
      if (currentPos.distanceTo(lastPositionRef.current) > 0.1) {
        lastPositionRef.current.copy(currentPos);
        onCameraUpdate(currentPos);
      }
    }
  });
  
  return null;
}
