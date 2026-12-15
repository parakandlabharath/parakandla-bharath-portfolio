// Pure math and validation helpers for the cinematic Liquid Glass portfolio.
// Decoupled from React/Three.js so they are fast to test with node:test.

export interface CameraKeyframe {
  progress: number;
  camX: number;
  camY: number;
  camZ: number;
  rotX: number;
  rotY: number;
  scale: number;
}

export const CHAPTER_KEYFRAMES: CameraKeyframe[] = [
  { progress: 0.0, camX: 0.0, camY: 0.05, camZ: 6.4, rotX: 0.15, rotY: 0.25, scale: 1.05 },
  { progress: 0.18, camX: 1.15, camY: 0.15, camZ: 4.5, rotX: 0.35, rotY: 1.05, scale: 1.16 }, // About
  { progress: 0.4, camX: -1.35, camY: -0.1, camZ: 5.7, rotX: -0.25, rotY: 2.1, scale: 0.92 }, // Skills
  { progress: 0.62, camX: 0.85, camY: 0.3, camZ: 6.1, rotX: 0.4, rotY: 3.15, scale: 0.88 }, // Projects
  { progress: 0.82, camX: -0.7, camY: -0.2, camZ: 5.2, rotX: -0.15, rotY: 4.1, scale: 1.0 }, // Experience
  { progress: 1.0, camX: 0.0, camY: 0.0, camZ: 4.8, rotX: 0.2, rotY: 5.1, scale: 1.12 }, // Contact
];

export function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

// Interpolate camera position, hero object rotation, and scale between scroll keyframes.
export function sampleCameraKeyframe(
  progress: number,
  keyframes: CameraKeyframe[] = CHAPTER_KEYFRAMES
): Omit<CameraKeyframe, 'progress'> {
  const p = clamp01(progress);
  if (keyframes.length === 0) {
    return { camX: 0, camY: 0, camZ: 6, rotX: 0, rotY: 0, scale: 1 };
  }
  if (p <= keyframes[0].progress) {
    const k = keyframes[0];
    return { camX: k.camX, camY: k.camY, camZ: k.camZ, rotX: k.rotX, rotY: k.rotY, scale: k.scale };
  }
  const last = keyframes[keyframes.length - 1];
  if (p >= last.progress) {
    return {
      camX: last.camX,
      camY: last.camY,
      camZ: last.camZ,
      rotX: last.rotX,
      rotY: last.rotY,
      scale: last.scale,
    };
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (p >= a.progress && p <= b.progress) {
      const span = b.progress - a.progress;
      const t = span > 0 ? (p - a.progress) / span : 0;
      // Smoothstep eases gently entering and leaving each chapter keyframe.
      const eased = t * t * (3 - 2 * t);
      return {
        camX: lerpNumber(a.camX, b.camX, eased),
        camY: lerpNumber(a.camY, b.camY, eased),
        camZ: lerpNumber(a.camZ, b.camZ, eased),
        rotX: lerpNumber(a.rotX, b.rotX, eased),
        rotY: lerpNumber(a.rotY, b.rotY, eased),
        scale: lerpNumber(a.scale, b.scale, eased),
      };
    }
  }

  return {
    camX: last.camX,
    camY: last.camY,
    camZ: last.camZ,
    rotX: last.rotX,
    rotY: last.rotY,
    scale: last.scale,
  };
}

// Map scroll progress through the About statement to per-word opacity (0.25 -> 1.0).
export function calculateWordOpacity(
  wordIndex: number,
  totalWords: number,
  progress: number
): number {
  if (totalWords <= 0) return 1;
  const p = clamp01(progress);
  const start = wordIndex / totalWords;
  const span = Math.max(0.08, 2.2 / totalWords);
  const local = clamp01((p - start * 0.85) / span);
  return Number((0.25 + local * 0.75).toFixed(3));
}

// Assemble email address at runtime to keep raw address out of static HTML scrapers.
export function assemblePortfolioEmail(): string {
  const user = ['kumar', 'b', '57871'].join('');
  const host = ['gmail', 'com'].join('.');
  return `${user}@${host}`;
}

export function buildContactMailto(subject = 'Entry-level Java developer opportunity'): string {
  return `mailto:${assemblePortfolioEmail()}?subject=${encodeURIComponent(subject)}`;
}

// Validate contact form fields without external libraries.
export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormValidation {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function validateContactForm(input: ContactFormInput): ContactFormValidation {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// Clamped 3D tilt angles (max 8deg per spec) from pointer position inside an element.
export function computeCardTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDeg = 8
): { rotateX: number; rotateY: number } {
  if (rect.width <= 0 || rect.height <= 0) return { rotateX: 0, rotateY: 0 };
  const x = clamp01((clientX - rect.left) / rect.width);
  const y = clamp01((clientY - rect.top) / rect.height);
  return {
    rotateX: Number(((0.5 - y) * 2 * maxDeg).toFixed(2)),
    rotateY: Number(((x - 0.5) * 2 * maxDeg).toFixed(2)),
  };
}
