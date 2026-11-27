export interface CameraChoreographyFrame {
  azimuth: number;
  elevation: number;
  distance: number;
  targetY: number;
  wingAngle: number;
  wingLift: number;
  lightIntensity: number;
  stageIndex: number;
  stageLabel: string;
}

interface Keyframe {
  progress: number;
  azimuth: number;
  elevation: number;
  distance: number;
  targetY: number;
  wingAngle: number;
  wingLift: number;
  lightIntensity: number;
  stageLabel: string;
}

const KEYFRAMES: Keyframe[] = [
  {
    progress: 0.0,
    azimuth: 0.65,
    elevation: 0.24,
    distance: 6.2,
    targetY: 0.55,
    wingAngle: 0.04,
    wingLift: 0.0,
    lightIntensity: 1.0,
    stageLabel: 'Front Aero Stance',
  },
  {
    progress: 0.33,
    azimuth: 1.57,
    elevation: 0.16,
    distance: 6.4,
    targetY: 0.52,
    wingAngle: 0.14,
    wingLift: 0.05,
    lightIntensity: 1.15,
    stageLabel: 'Monofuselage Profile',
  },
  {
    progress: 0.66,
    azimuth: 2.75,
    elevation: 0.28,
    distance: 5.7,
    targetY: 0.58,
    wingAngle: 0.28,
    wingLift: 0.12,
    lightIntensity: 1.25,
    stageLabel: 'Active Rear Diffuser',
  },
  {
    progress: 1.0,
    azimuth: 3.65,
    elevation: 0.68,
    distance: 4.8,
    targetY: 0.62,
    wingAngle: 0.34,
    wingLift: 0.16,
    lightIntensity: 1.35,
    stageLabel: 'V12 Engine Bay',
  },
];

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function evaluateScrollChoreography(scrollProgress: number): CameraChoreographyFrame {
  const p = clamp01(scrollProgress);

  let lower = KEYFRAMES[0];
  let upper = KEYFRAMES[KEYFRAMES.length - 1];
  let stageIndex = 0;

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (p >= KEYFRAMES[i].progress && p <= KEYFRAMES[i + 1].progress) {
      lower = KEYFRAMES[i];
      upper = KEYFRAMES[i + 1];
      stageIndex = i;
      break;
    }
  }

  const span = upper.progress - lower.progress;
  const localT = span > 0 ? smoothstep((p - lower.progress) / span) : 0;

  return {
    azimuth: lerp(lower.azimuth, upper.azimuth, localT),
    elevation: lerp(lower.elevation, upper.elevation, localT),
    distance: lerp(lower.distance, upper.distance, localT),
    targetY: lerp(lower.targetY, upper.targetY, localT),
    wingAngle: lerp(lower.wingAngle, upper.wingAngle, localT),
    wingLift: lerp(lower.wingLift, upper.wingLift, localT),
    lightIntensity: lerp(lower.lightIntensity, upper.lightIntensity, localT),
    stageIndex: localT > 0.5 ? Math.min(stageIndex + 1, KEYFRAMES.length - 1) : stageIndex,
    stageLabel: localT > 0.5 ? upper.stageLabel : lower.stageLabel,
  };
}

export function sphericalToCartesian(
  azimuth: number,
  elevation: number,
  distance: number,
  targetY: number
): { x: number; y: number; z: number } {
  const cosElev = Math.cos(elevation);
  return {
    x: Math.sin(azimuth) * cosElev * distance,
    y: targetY + Math.sin(elevation) * distance,
    z: Math.cos(azimuth) * cosElev * distance,
  };
}
