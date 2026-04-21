"use client";

import { useState } from "react";

interface CopyButtonProps {
  value: string;
  className?: string;
  copiedLabel?: string;
  label?: string;
}

export function CopyButton({
  value,
  className,
  copiedLabel = "copied",
  label = "copy",
}: CopyButtonProps) {
  const [done, setDone] = useState(false);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch {
      setDone(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={className}
      aria-label="Copy to clipboard"
    >
      {done ? copiedLabel : label}
    </button>
  );
}
