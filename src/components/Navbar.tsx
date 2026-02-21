"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <>
      {/* ========== MOBILE Navbar ========== */}
      <nav className="lg:hidden flex items-center justify-between w-full h-6 px-4">
        <Image
          src="/assets/ui/back-arrow.svg"
          alt="Back"
          width={24}
          height={24}
          className="w-6 h-6 shrink-0"
        />
        <div className="flex items-center gap-1">
          <span className="font-semibold text-[16px] text-white tracking-[-0.32px] leading-[22.4px]">
            Compare Cards
          </span>
          {/* Small right chevron */}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-white opacity-70">
            <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {/* Hamburger button with border and shadow */}
        <button
          className="shrink-0 flex items-center justify-center cursor-pointer bg-transparent"
          style={{
            width: 22.4,
            height: 22.4,
            borderRadius: 6,
            border: "1px solid #D3DDFD",
            boxShadow: "0px 4px 6px 0px rgba(92,120,207,0.37)",
          }}
        >
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <line x1="1" y1="1" x2="13" y2="1" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="1" y1="5" x2="13" y2="5" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="1" y1="9" x2="13" y2="9" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {/* ========== DESKTOP Navbar ========== */}
      <nav className="hidden lg:flex items-center justify-between w-full h-[46px] px-[108px]">
        {/* Left side: Logo + Brand + Breadcrumb */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Image
            src="/assets/ui/logo.svg"
            alt="Great Card"
            width={116}
            height={39}
            className="h-8 w-auto shrink-0"
          />

          {/* Breadcrumb separator */}
          <div className="w-px h-6 bg-white/30" />

          {/* Breadcrumb */}
          <div className="flex items-center gap-1 text-sm font-medium leading-[16.8px] tracking-[0.28px]">
            <span className="text-white/45 hover:text-white cursor-pointer">Home</span>
            <span className="text-white/45 mx-0.5">/</span>
            <span className="text-white/45 hover:text-white cursor-pointer">Credit Card Store</span>
            <span className="text-white/45 mx-0.5">/</span>
            <span className="text-white font-semibold">Compare Cards</span>
          </div>
        </div>

        {/* Right side: search + hamburger */}
        <div className="flex items-center gap-4">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-white/80 cursor-pointer hover:text-white">
            <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M14 14L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {/* Desktop hamburger button - 46x46 with 12% white fill */}
          <button
            className="shrink-0 flex items-center justify-center cursor-pointer"
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.12)",
              border: "1.4375px solid #D3DDFD",
              boxShadow: "0px 5.75px 8.625px 0px rgba(92,120,207,0.37)",
            }}
          >
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
              <line x1="1" y1="2" x2="19" y2="2" stroke="white" strokeWidth="3" strokeLinecap="round" />
              <line x1="1" y1="8" x2="19" y2="8" stroke="white" strokeWidth="3" strokeLinecap="round" />
              <line x1="1" y1="14" x2="19" y2="14" stroke="white" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>
    </>
  );
}
