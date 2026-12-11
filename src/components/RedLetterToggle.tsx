"use client";

import { useEffect, useState } from "react";

/** A button that turns the red words on or off. It remembers the reader's choice on that device. */
export default function RedLetterToggle() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem("red-letter") === "off") {
        setOn(false);
        document.documentElement.dataset.red = "off";
      }
    } catch {
      // Storage can be blocked; the words simply stay red.
    }
  }, []);

  function flip() {
    const next = !on;
    setOn(next);
    document.documentElement.dataset.red = next ? "on" : "off";
    try {
      localStorage.setItem("red-letter", next ? "on" : "off");
    } catch {
      // Not saving the choice is fine.
    }
  }

  return (
    <button type="button" className="btn" onClick={flip} aria-pressed={on}>
      {on ? "Turn the red words off" : "Turn the red words on"}
    </button>
  );
}
