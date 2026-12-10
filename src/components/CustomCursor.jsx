import React, { useEffect, useState } from "react";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const clickableSelector = [
      "a",
      "button",
      "input",
      "select",
      "textarea",
      "label",
      "summary",
      "video[controls]",
      "audio[controls]",
      "iframe",
      "[role='button']",
      "[role='link']",
      "[tabindex]:not([tabindex='-1'])",
      "[onclick]",
      "[data-clickable]",
      "[style*='cursor: pointer']",
      "[style*='cursor:pointer']",
    ].join(",");

    const isClickable = (target) => {
      if (!(target instanceof Element)) return false;

      const element = target.closest(clickableSelector);

      if (element) return true;

      let current = target;

      while (current && current !== document.body) {
        if (window.getComputedStyle(current).cursor === "pointer") {
          return true;
        }

        current = current.parentElement;
      }

      return false;
    };

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setIsHovering(isClickable(e.target));
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOut = (e) => {
      if (!e.relatedTarget) {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden hidden md:block">
      {/* CENTER DOT */}
      <div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 rounded-full transition-all duration-200 ease-out"
        style={{
          width: isHovering ? "10px" : "8px",
          height: isHovering ? "10px" : "8px",
          backgroundColor: isHovering ? "#fff" : "#1E90FF",
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${isClicking ? 0.75 : 1})`,
        }}
      />

      {/* OUTER RING */}
      <div
        id="custom-cursor-ring"
        className="fixed top-0 left-0 rounded-full border transition-all duration-200 ease-out"
        style={{
          width: isHovering ? "56px" : "36px",
          height: isHovering ? "56px" : "36px",
          borderColor: isHovering ? "#fff" : "rgba(30, 144, 255, 0.6)",
          backgroundColor: isHovering
            ? "rgba(255,255,255,0.08)"
            : "transparent",
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${isClicking ? 0.9 : 1})`,
        }}
      />
    </div>
  );
};

export default CustomCursor;
