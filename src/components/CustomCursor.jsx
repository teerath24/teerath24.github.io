import React, { useEffect, useState } from "react";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden hidden md:block">
      <div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-2 h-2 bg-[#1E90FF] rounded-full transition-[width,height,background-color,box-shadow] duration-200 ease-out"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${
            isClicking ? 0.75 : 1
          })`,
        }}
      />

      <div
        id="custom-cursor-ring"
        className={`fixed top-0 left-0 w-9 h-9 rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out ${
          isClicking ? "border-[#1E90FF]" : "border-[#1E90FF]/60"
        }`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${
            isClicking ? 0.9 : 1
          })`,
        }}
      />
    </div>
  );
};

export default CustomCursor;
