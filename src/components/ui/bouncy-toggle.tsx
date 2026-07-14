"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface PremiumToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  ariaLabel?: string;
}

export function PremiumToggle({
  checked,
  defaultChecked = false,
  onChange,
  label,
  ariaLabel,
}: PremiumToggleProps) {
  const [isChecked, setIsChecked] = useState(checked ?? defaultChecked);
  const [isPressed, setIsPressed] = useState(false);
  const currentChecked = checked ?? isChecked;

  const handleToggle = () => {
    const newValue = !currentChecked;

    if (checked === undefined) {
      setIsChecked(newValue);
    }

    onChange?.(newValue);
  };

  return (
    <div className="flex items-center gap-3">
      {label && (
        <span
          className={cn(
            "text-sm font-medium transition-colors duration-300",
            currentChecked ? "text-foreground" : "text-secondary",
          )}
        >
          {label}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={currentChecked}
        aria-label={ariaLabel ?? label}
        onClick={handleToggle}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        className={cn(
          "group relative h-8 w-14 rounded-full p-1 transition-all duration-500 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          currentChecked ? "bg-foreground" : "bg-secondary/25",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full transition-opacity duration-500",
            currentChecked
              ? "opacity-100 shadow-[0_0_20px_rgba(232,228,219,0.16)]"
              : "opacity-0",
          )}
        />

        <div
          className={cn(
            "absolute inset-[2px] rounded-full transition-all duration-500",
            currentChecked
              ? "bg-gradient-to-b from-foreground to-foreground/90"
              : "bg-transparent",
          )}
        />

        <div
          className={cn(
            "relative h-6 w-6 rounded-full bg-background shadow-lg transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]",
            currentChecked ? "translate-x-6" : "translate-x-0",
            isPressed && "scale-90 duration-150",
          )}
        >
          <div className="absolute inset-[2px] rounded-full bg-gradient-to-b from-background via-background to-secondary/20" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-background/80 via-transparent to-transparent" />
          <div
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500",
              currentChecked
                ? "h-2 w-2 scale-100 bg-foreground opacity-100"
                : "h-1.5 w-1.5 scale-100 bg-secondary/70 opacity-100",
            )}
          />
          <div
            className={cn(
              "absolute inset-0 rounded-full transition-all duration-700",
              currentChecked
                ? "scale-150 animate-ping bg-foreground/20 opacity-0"
                : "scale-100 opacity-0",
            )}
            key={currentChecked ? "on" : "off"}
          />
        </div>
      </button>
    </div>
  );
}
