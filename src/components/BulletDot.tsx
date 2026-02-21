"use client";

interface BulletDotProps {
  color?: string;
  className?: string;
}

export default function BulletDot({ color = "#454545", className = "" }: BulletDotProps) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full mt-[5px] lg:mt-[8px] w-[5px] h-[5px] lg:w-[6px] lg:h-[6px] ${className}`}
      style={{
        backgroundColor: color,
      }}
    />
  );
}
