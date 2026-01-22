"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CompareProps {
  firstImage?: string;
  secondImage?: string;
  firstContent?: React.ReactNode;
  secondContent?: React.ReactNode;
  className?: string;
  firstImageClassName?: string;
  secondImageClassname?: string;
  initialSliderPercentage?: number;
  slideMode?: "hover" | "drag";
  showHandlebar?: boolean;
  autoplay?: boolean;
  autoplayDuration?: number;
}

export const Compare = ({
  firstImage,
  secondImage,
  firstContent,
  secondContent,
  className,
  firstImageClassName,
  secondImageClassname,
  initialSliderPercentage = 50,
  slideMode = "hover",
  showHandlebar = true,
  autoplay = false,
  autoplayDuration = 5000,
}: CompareProps) => {
  const [sliderXPercent, setSliderXPercent] = useState(initialSliderPercentage);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const directionRef = useRef<1 | -1>(-1);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoplay) return;
    if (isDragging) return;
    if (isHovering && slideMode === "hover") return;

    const intervalMs = 30;
    const step = 100 / (autoplayDuration / intervalMs);

    const id = window.setInterval(() => {
      setSliderXPercent((prev) => {
        const next = prev + directionRef.current * step;
        if (next <= 10) {
          directionRef.current = 1;
          return 10;
        }
        if (next >= 90) {
          directionRef.current = -1;
          return 90;
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [autoplay, autoplayDuration, isDragging, isHovering, slideMode]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (slideMode === "hover" || (slideMode === "drag" && isDragging)) {
        const rect = sliderRef.current?.getBoundingClientRect();
        if (rect) {
          const x = e.clientX - rect.left;
          const percent = (x / rect.width) * 100;
          setSliderXPercent(Math.max(0, Math.min(100, percent)));
        }
      }
    },
    [slideMode, isDragging]
  );

  const handleMouseDown = useCallback(() => {
    if (slideMode === "drag") {
      setIsDragging(true);
    }
  }, [slideMode]);

  const handleMouseUp = useCallback(() => {
    if (slideMode === "drag") {
      setIsDragging(false);
    }
  }, [slideMode]);

  const handleMouseLeave = useCallback(() => {
    if (slideMode === "drag") {
      setIsDragging(false);
    }
  }, [slideMode]);

  return (
    <div
      ref={sliderRef}
      className={cn("relative overflow-hidden rounded-3xl", className)}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovering(true)}
      onMouseOut={() => setIsHovering(false)}
      style={{ cursor: slideMode === "drag" ? "ew-resize" : "default" }}
    >
      {/* First Layer (Background) */}
      <div className="absolute inset-0 w-full h-full">
        {firstImage ? (
          <img
            src={firstImage}
            alt="First comparison"
            className={cn("w-full h-full object-cover", firstImageClassName)}
          />
        ) : (
          firstContent
        )}
      </div>

      {/* Second Layer (Foreground with clip) */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          clipPath: `inset(0 ${100 - sliderXPercent}% 0 0)`,
          transition: "clip-path 350ms ease",
        }}
      >
        {secondImage ? (
          <img
            src={secondImage}
            alt="Second comparison"
            className={cn("w-full h-full object-cover", secondImageClassname)}
          />
        ) : (
          secondContent
        )}
      </div>

      {/* Slider Handle */}
      {showHandlebar && (
        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-30"
          style={{
            left: `${sliderXPercent}%`,
            transform: "translateX(-50%)",
          }}
          animate={{ left: `${sliderXPercent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {/* Handle Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 bg-gray-400 rounded-full" />
              <div className="w-0.5 h-4 bg-gray-400 rounded-full" />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
