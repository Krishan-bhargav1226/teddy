import confetti from 'canvas-confetti';

export const triggerAddToCartConfetti = (originX: number = 0.5, originY: number = 0.5) => {
  // Heart & warm celebratory colors burst
  confetti({
    particleCount: 40,
    spread: 60,
    origin: { x: originX, y: originY },
    colors: ['#F4C7C3', '#DDA15E', '#E9C46A', '#D9736A', '#FFFDF9'],
    shapes: ['circle', 'square'],
    scalar: 0.9,
    ticks: 120,
  });
};

export const triggerOrderCelebration = () => {
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    
    // Launch from both left and right bottom corners
    confetti({
      ...defaults,
      particleCount,
      origin: { x: 0.2, y: 0.7 },
      colors: ['#D4AF37', '#F4C7C3', '#C08552', '#3E2723', '#FBE2E0']
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: 0.8, y: 0.7 },
      colors: ['#D4AF37', '#F4C7C3', '#C08552', '#3E2723', '#FBE2E0']
    });
  }, 250);
};
