"use client";

import { useEffect, useRef } from "react";

type SmokeParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  lifetime: number;
  size: number;
};

const interactiveSelector = "a, button, input, textarea, select, label, [role='button']";

export function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles: SmokeParticle[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let previousX = 0;
    let previousY = 0;
    let hasPointer = false;
    let isHovering = false;
    let isPressed = false;
    let frameId: number | null = null;
    let lastFrameTime = 0;
    let pixelRatio = 1;

    const isEnabled = () => finePointer.matches && !reducedMotion.matches;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      requestFrame();
    };

    const requestFrame = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(drawFrame);
    };

    const drawFrame = (time: number) => {
      frameId = null;
      const elapsed = lastFrameTime ? Math.min((time - lastFrameTime) / 1000, 0.05) : 0;
      lastFrameTime = time;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let hasLiveParticles = false;
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.age += elapsed;
        if (particle.age >= particle.lifetime) {
          particles.splice(index, 1);
          continue;
        }

        hasLiveParticles = true;
        particle.x += particle.vx * elapsed;
        particle.y += particle.vy * elapsed;
        particle.size += elapsed * 14;

        const opacity = 1 - particle.age / particle.lifetime;
        const radius = particle.size;
        const smoke = context.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          radius,
        );
        smoke.addColorStop(0, `rgba(73, 66, 201, ${opacity * 0.26})`);
        smoke.addColorStop(0.42, `rgba(255, 255, 255, ${opacity * 0.14})`);
        smoke.addColorStop(1, "rgba(255, 255, 255, 0)");
        context.fillStyle = smoke;
        context.beginPath();
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        context.fill();
      }

      if (hasPointer && isEnabled()) {
        const radius = isPressed ? 6 : isHovering ? 15 : 9;
        context.beginPath();
        context.arc(pointerX, pointerY, radius, 0, Math.PI * 2);
        context.fillStyle = isHovering ? "rgba(220, 46, 39, 0.12)" : "rgba(220, 46, 39, 0.06)";
        context.strokeStyle = "rgba(220, 46, 39, 0.88)";
        context.lineWidth = 1.25;
        context.shadowColor = "rgba(220, 46, 39, 0.3)";
        context.shadowBlur = 10;
        context.fill();
        context.stroke();
        context.shadowBlur = 0;

        context.beginPath();
        context.arc(pointerX, pointerY, isPressed ? 1.5 : 2.2, 0, Math.PI * 2);
        context.fillStyle = "rgba(220, 46, 39, 0.95)";
        context.fill();
      }

      if (hasLiveParticles) requestFrame();
    };

    const addParticle = (x: number, y: number) => {
      if (particles.length >= 180) particles.shift();
      particles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 24,
        vx: (Math.random() - 0.5) * 50,
        vy: -12 - Math.random() * 36,
        age: 0,
        lifetime: 1.15 + Math.random() * 0.4,
        size: 18 + Math.random() * 12,
      });
    };

    const updateHoverState = (target: EventTarget | null) => {
      isHovering = target instanceof Element && target.closest(interactiveSelector) !== null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isEnabled() || event.pointerType === "touch") return;

      const hadPointer = hasPointer;
      pointerX = event.clientX;
      pointerY = event.clientY;
      hasPointer = true;
      updateHoverState(event.target);

      const distance = hadPointer ? Math.hypot(pointerX - previousX, pointerY - previousY) : 0;
      if (distance > 3) {
        const steps = Math.min(3, Math.max(1, Math.floor(distance / 12)));
        for (let step = 1; step <= steps; step += 1) {
          const progress = step / steps;
          const x = previousX + (pointerX - previousX) * progress;
          const y = previousY + (pointerY - previousY) * progress;
          for (let puff = 0; puff < 2; puff += 1) addParticle(x, y);
        }
      }

      previousX = pointerX;
      previousY = pointerY;
      requestFrame();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!isEnabled() || event.pointerType === "touch") return;
      isPressed = true;
      requestFrame();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!isEnabled() || event.pointerType === "touch") return;
      isPressed = false;
      requestFrame();
    };

    const handlePointerLeave = () => {
      hasPointer = false;
      isPressed = false;
      requestFrame();
    };

    const syncPreferences = () => {
      document.documentElement.classList.toggle("custom-cursor-active", isEnabled());
      if (!isEnabled()) {
        hasPointer = false;
        particles.length = 0;
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        frameId = null;
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) return;
      particles.length = 0;
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    resizeCanvas();
    syncPreferences();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    finePointer.addEventListener("change", syncPreferences);
    reducedMotion.addEventListener("change", syncPreferences);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      finePointer.removeEventListener("change", syncPreferences);
      reducedMotion.removeEventListener("change", syncPreferences);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  return <canvas aria-hidden="true" className="smoke-cursor-canvas" ref={canvasRef} />;
}
