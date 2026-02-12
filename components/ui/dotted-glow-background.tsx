"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DottedGlowBackgroundProps {
  className?: string;
  opacity?: number;
  gap?: number;
  radius?: number;
  colorLightVar?: string;
  glowColorLightVar?: string;
  colorDarkVar?: string;
  glowColorDarkVar?: string;
  backgroundOpacity?: number;
  speedMin?: number;
  speedMax?: number;
  speedScale?: number;
}

export function DottedGlowBackground({
  className,
  opacity = 1,
  gap = 10,
  radius = 1.6,
  colorLightVar = "--color-neutral-500",
  glowColorLightVar = "--color-neutral-600",
  colorDarkVar = "--color-neutral-500",
  glowColorDarkVar = "--color-sky-800",
  backgroundOpacity = 0,
  speedMin = 0.3,
  speedMax = 1.6,
  speedScale = 1,
}: DottedGlowBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let dots: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      glowIntensity: number;
      glowDirection: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initDots();
    };

    const initDots = () => {
      dots = [];
      const cols = Math.ceil(canvas.width / gap);
      const rows = Math.ceil(canvas.height / gap);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          dots.push({
            x: i * gap,
            y: j * gap,
            vx: (Math.random() - 0.5) * speedMin * speedScale,
            vy: (Math.random() - 0.5) * speedMin * speedScale,
            glowIntensity: Math.random(),
            glowDirection: Math.random() > 0.5 ? 1 : -1,
          });
        }
      }
    };

    const getComputedColor = (cssVar: string, fallback: string) => {
      const color = getComputedStyle(document.documentElement).getPropertyValue(
        cssVar.replace("--", "")
      );
      return color.trim() || fallback;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = document.documentElement.classList.contains("dark");
      
      // Use fallback colors if CSS variables don't exist
      const dotColor = getComputedColor(
        isDark ? colorDarkVar : colorLightVar,
        isDark ? "rgb(100, 200, 255)" : "rgb(163, 163, 163)"
      );
      const glowColor = getComputedColor(
        isDark ? glowColorDarkVar : glowColorLightVar,
        isDark ? "rgba(14, 165, 233, 0.6)" : "rgba(82, 82, 82, 0.8)"
      );

      dots.forEach((dot) => {
        // Update glow
        dot.glowIntensity += dot.glowDirection * 0.02;
        if (dot.glowIntensity > 1 || dot.glowIntensity < 0) {
          dot.glowDirection *= -1;
          dot.glowIntensity = Math.max(0, Math.min(1, dot.glowIntensity));
        }

        // Update position
        dot.x += dot.vx;
        dot.y += dot.vy;

        // Bounce off edges
        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;

        // Draw glow
        const gradient = ctx.createRadialGradient(
          dot.x,
          dot.y,
          0,
          dot.x,
          dot.y,
          radius * 5 * dot.glowIntensity
        );
        gradient.addColorStop(0, glowColor);
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.globalAlpha = opacity * dot.glowIntensity * 0.8;
        ctx.fillRect(
          dot.x - radius * 5,
          dot.y - radius * 5,
          radius * 10,
          radius * 10
        );

        // Draw dot
        ctx.fillStyle = dotColor;
        ctx.globalAlpha = opacity * 0.9;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [
    isMounted,
    gap,
    radius,
    opacity,
    colorLightVar,
    glowColorLightVar,
    colorDarkVar,
    glowColorDarkVar,
    backgroundOpacity,
    speedMin,
    speedMax,
    speedScale,
  ]);

  if (!isMounted) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className={cn(
        "fixed inset-0 h-full w-full",
        className
      )}
      style={{
        opacity: backgroundOpacity,
      }}
    />
  );
}
