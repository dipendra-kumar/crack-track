import confetti from "canvas-confetti";

export function fireMilestoneConfetti() {
  const duration = 2500;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ["#3b82f6", "#8b5cf6", "#22c55e", "#f59e0b"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ["#3b82f6", "#8b5cf6", "#22c55e", "#f59e0b"],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export function firePhaseConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#3b82f6", "#8b5cf6", "#22c55e"],
  });
}
