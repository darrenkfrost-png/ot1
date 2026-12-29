/** The bend shared by the tunnel's wall (tunnelEngine.ts) and the pictures hung in it (FlyThrough.tsx). */
export const KX = 0.00071;
export const KY = 0.00053;

/** How far the tunnel's middle has wandered `d` in front of an eye at `eye`, seen by someone facing along it. */
export const bend = (eye: number, d: number, ax: number, ay: number): [number, number] => [
  ax * (Math.sin((eye + d) * KX) - Math.sin(eye * KX) - d * KX * Math.cos(eye * KX)),
  ay * (Math.sin((eye + d) * KY + 1) - Math.sin(eye * KY + 1) - d * KY * Math.cos(eye * KY + 1)),
];
