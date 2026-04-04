"use client";
import { useState } from "react";

export default function ImageMagnifier({ src }: { src: string }) {
  const [backgroundPos, setBackgroundPos] = useState("0% 0%");
  const [showMagnifier, setShowMagnifier] = useState(false);

  const handleMouseMove = (e: any) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setBackgroundPos(`${x}% ${y}%`);
  };

  return (
    <div
      className="relative w-full h-[500px] overflow-hidden"
      onMouseEnter={() => setShowMagnifier(true)}
      onMouseLeave={() => setShowMagnifier(false)}
      onMouseMove={handleMouseMove}
      style={{
        backgroundImage: `url(${src})`,
        backgroundPosition: backgroundPos,
        backgroundSize: showMagnifier ? "200%" : "100%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <img
        src={src}
        alt="product"
        className="w-full h-full object-contain opacity-0"
      />
    </div>
  );
}
