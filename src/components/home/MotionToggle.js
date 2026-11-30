"use client";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// Stops the hero's looping light (headline glint, beam, ribbon). Remembered on this device; hidden when the
// visitor already asked their system for reduced motion, since nothing loops for them.
export default function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const set = (p) => {
    document.documentElement.dataset.motion = p ? "paused" : "";
    window.dispatchEvent(new Event("j-motion"));
    setPaused(p);
  };
  useEffect(() => {
    try { if (localStorage.getItem("j-motion") === "paused") set(true); } catch {}
  }, []);
  const toggle = () => {
    set(!paused);
    try { localStorage.setItem("j-motion", !paused ? "paused" : "playing"); } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-label={paused ? "Play background motion" : "Pause background motion"} className="j-motion-toggle inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-signal hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  );
}
