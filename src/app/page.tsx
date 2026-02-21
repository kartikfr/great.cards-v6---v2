"use client";

import Navbar from "@/components/Navbar";
import NavigationPills from "@/components/NavigationPills";
import CardToCompare from "@/components/CardToCompare";
import InfoAccordion from "@/components/InfoAccordion";
import { cards, accordionSections } from "@/data/cardData";

export default function ComparePage() {
  return (
    <div className="min-h-screen relative">
      {/* ==================== TOP SECTION (Gradient Hero) ==================== */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(116.4deg, #4252DE 0.78%, #4653DF 24.5%, #5258E0 48.1%, #528EEA 100%)",
        }}
      >
        {/* Decorative overlay gradient */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(217,217,217,0) 54.1%, rgba(189,189,189,1))",
            opacity: 0.06,
          }}
        />

        <div className="relative z-10 flex flex-col py-4 lg:py-0 max-w-[1440px] mx-auto w-full">
          {/* ---- Desktop: Top padded area ---- */}
          <div className="hidden lg:block pt-8 pb-4">
            <Navbar />
          </div>

          {/* ---- Mobile: Top nav ---- */}
          <div className="lg:hidden mb-3">
            <Navbar />
          </div>

          {/* ---- Page Title (Desktop) ---- */}
          <div className="hidden lg:flex items-center justify-center py-3">
            <h1 className="text-xl font-semibold text-white tracking-[-0.32px] leading-[22.4px]">
              Compare Credit Cards
            </h1>
          </div>

          {/* ---- Navigation Pills ---- */}
          <div className="px-3 lg:px-[126px] mb-3 lg:mb-6">
            <NavigationPills />
          </div>

          {/* ---- Cards to Compare ---- */}
          <div className="flex gap-[30px] px-3 pb-4 lg:px-[108px] lg:pb-8 lg:gap-0">
            <div className="flex-1 flex items-center gap-2 lg:py-3 lg:border-r lg:border-white/15 lg:pr-6">
              <CardToCompare
                name={cards[0].name}
                image={cards[0].image}
                shine={cards[0].shine}
              />
            </div>
            <div className="flex-1 flex items-center gap-2 lg:py-3 lg:pl-6">
              <CardToCompare
                name={cards[1].name}
                image={cards[1].image}
                shine={cards[1].shine}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== COMPARE TABLE ==================== */}
      <div className="w-full pb-[72px] lg:pb-0 max-w-[1440px] mx-auto bg-white">
        {accordionSections.map((section, index) => (
          <InfoAccordion
            key={section.id}
            section={section}
            defaultOpen={index < 2}
          />
        ))}
      </div>

      {/* ==================== MOBILE APPLY BUTTONS (fixed bottom bar) ==================== */}
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-white flex items-center justify-center gap-6 px-4 z-50"
        style={{
          boxShadow: "0px -2px 8px 0px rgba(0,0,0,0.16)",
          paddingTop: 12,
          paddingBottom: 12,
        }}
      >
        {/* Decorative top line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-[#f5f6fa]" />

        <button
          className="flex-1 flex items-center justify-center gap-2 py-[10px] rounded-md font-semibold text-sm text-[#0064e0] bg-[#edf4fd] cursor-pointer"
          style={{ border: "1px solid #0064e0" }}
        >
          Apply Now
        </button>
        <button
          className="flex-1 flex items-center justify-center gap-2 py-[10px] rounded-md font-semibold text-sm text-[#0064e0] bg-[#edf4fd] cursor-pointer"
          style={{ border: "1px solid #0064e0" }}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}
