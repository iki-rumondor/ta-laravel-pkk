import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ExternalLink, 
  Info, 
  ChevronRight,
  BookOpen,
  Sparkles
} from 'lucide-react';

export function InteractiveGuide({
  title,
  subtitle,
  sections = [],
}) {
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id || '');

  // Separate standard menu sections from special marked sections
  const menuSections = sections.filter((s) => !s.isSpecial);
  const specialSections = sections.filter((s) => s.isSpecial);

  const activeIndex = sections.findIndex((s) => s.id === activeSectionId);
  const activeSection = sections[activeIndex >= 0 ? activeIndex : 0] || sections[0];
  const totalSections = sections.length;
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === totalSections - 1;

  const handlePrev = () => {
    if (!isFirst && activeIndex > 0) {
      setActiveSectionId(sections[activeIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (!isLast && activeIndex < totalSections - 1) {
      setActiveSectionId(sections[activeIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const ActiveIcon = activeSection?.icon || BookOpen;

  const resolveHref = (section) => {
    if (!section) return '#';
    try {
      if (section.routeName && typeof window.route === 'function' && window.route().has(section.routeName)) {
        return window.route(section.routeName);
      }
    } catch {
      // Fallback to routePath
    }
    return section.routePath || '#';
  };

  const renderNavButton = (section, idx, isSpecialItem = false) => {
    const Icon = section.icon || BookOpen;
    const isActive = section.id === activeSection?.id;

    return (
      <button
        key={section.id}
        onClick={() => {
          setActiveSectionId(section.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`group shrink-0 lg:shrink text-left p-3 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer min-h-[48px] ${
          isActive
            ? isSpecialItem
              ? 'bg-amber-50/80 border-amber-500 shadow-xs ring-1 ring-amber-400 text-amber-900 font-semibold'
              : 'bg-blue-50/70 border-primary shadow-xs ring-1 ring-primary/20 text-primary font-semibold'
            : isSpecialItem
              ? 'bg-amber-50/30 border-amber-200/80 hover:bg-amber-50 hover:border-amber-300 text-[#313131]'
              : 'bg-white border-[#d9d9d9] hover:bg-slate-50 hover:border-slate-300 text-[#313131]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
              isActive
                ? isSpecialItem
                  ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                  : 'bg-primary text-white border-primary shadow-xs'
                : isSpecialItem
                  ? 'bg-amber-100 text-amber-700 border-amber-200'
                  : 'bg-slate-100 text-slate-600 border-[#d9d9d9] group-hover:bg-slate-200'
            }`}
          >
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {!isSpecialItem && (
                <span className={`text-[11px] font-mono font-bold ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                  {String(idx + 1).padStart(2, '0')}.
                </span>
              )}
              <h2 className={`text-xs sm:text-sm font-bold truncate ${
                isActive 
                  ? isSpecialItem ? 'text-amber-950' : 'text-primary' 
                  : 'text-[#313131]'
              }`}>
                {section.title}
              </h2>
            </div>
            {isSpecialItem && (
              <span className="inline-block text-[9px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded mt-0.5 border border-amber-200">
                Informasi Khusus
              </span>
            )}
          </div>
        </div>

        <ChevronRight
          className={`w-4 h-4 shrink-0 transition-transform hidden lg:block ${
            isActive 
              ? isSpecialItem ? 'text-amber-700 translate-x-0.5' : 'text-primary translate-x-0.5' 
              : 'text-slate-300 group-hover:text-slate-400'
          }`}
        />
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-5 max-w-6xl mx-auto w-full pb-10">
      {/* Standard Page Header (Exact match with other pages like Transactions, Orders, Dashboard) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#d9d9d9] gap-4">
        <div>
          <h1 className="text-base font-bold text-[#313131]">{title}</h1>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>

      {/* Main Two-Column Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Side: Navigation Menu Selector (Sidebar Modul) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Group 1: Daftar Panduan Menu (Matches Actual Sidebar/Navbar) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Daftar Panduan Menu
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {menuSections.length} Menu
              </span>
            </div>

            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 scrollbar-none">
              {menuSections.map((section, idx) => renderNavButton(section, idx, false))}
            </div>
          </div>

          {/* Group 2: Informasi Khusus (If Any Non-Menu / Special Items Exist) */}
          {specialSections.length > 0 && (
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-200/80">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  Informasi Khusus &amp; Ketentuan
                </span>
                <span className="text-[10px] text-amber-700/80 font-medium">
                  Aturan Sistem
                </span>
              </div>

              <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 scrollbar-none">
                {specialSections.map((section, idx) => renderNavButton(section, idx, true))}
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Active Section Stage (HANYA SATU SECTION AKTIF DITAMPILKAN) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {activeSection && (
            <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-5">
              
              {/* Active Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-start gap-3.5">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    activeSection.isSpecial 
                      ? 'bg-amber-50 text-amber-700 border-amber-200' 
                      : 'bg-blue-50 text-primary border-blue-200'
                  }`}>
                    <ActiveIcon className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      {activeSection.isSpecial ? (
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-300 uppercase tracking-wide">
                          Informasi Khusus
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono font-bold text-slate-400">
                          MENU {String(menuSections.findIndex((s) => s.id === activeSection.id) + 1).padStart(2, '0')}
                        </span>
                      )}
                      
                      {activeSection.routePath && (
                        <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                          {activeSection.routePath}
                        </span>
                      )}
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-[#313131] mt-1">
                      {activeSection.title}
                    </h2>
                  </div>
                </div>

                {/* Direct Action Link to the Actual Page */}
                {activeSection.actionLabel && activeSection.routePath && (
                  <Link
                    href={resolveHref(activeSection)}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white transition-colors text-xs font-bold shrink-0 min-h-[40px]"
                  >
                    <span>{activeSection.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              {/* Section Summary / Purpose */}
              {activeSection.summary && (
                <div className="p-3.5 bg-slate-50 rounded-xl border border-[#d9d9d9]">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {activeSection.isSpecial ? 'Tujuan Ketentuan' : 'Fungsi Menu'}
                  </h3>
                  <p className="text-sm text-[#313131] leading-relaxed">
                    {activeSection.summary}
                  </p>
                </div>
              )}

              {/* Step-by-Step Instructions */}
              {activeSection.steps && activeSection.steps.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {activeSection.isSpecial ? 'Rincian Ketentuan' : 'Tata Cara Penggunaan'}
                  </h3>

                  <div className="grid grid-cols-1 gap-2.5">
                    {activeSection.steps.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3.5 rounded-xl border border-[#d9d9d9] bg-white hover:bg-slate-50/50 transition-colors flex items-start gap-3"
                      >
                        <div className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-2xs ${
                          activeSection.isSpecial ? 'bg-amber-600 text-white' : 'bg-primary text-white'
                        }`}>
                          {sIdx + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xs sm:text-sm font-bold text-[#313131]">
                            {step.title}
                          </h4>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Note / Important Rule */}
              {activeSection.keyNote && (
                <div className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                  activeSection.isSpecial 
                    ? 'bg-amber-50/70 border-amber-200 text-amber-950' 
                    : 'bg-blue-50/60 border-blue-200 text-[#313131]'
                }`}>
                  <Info className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                    activeSection.isSpecial ? 'text-amber-700' : 'text-primary'
                  }`} />
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <h4 className="font-bold mb-0.5">
                      {activeSection.keyNote.title || 'Catatan Penting'}
                    </h4>
                    <p className={activeSection.isSpecial ? 'text-amber-900' : 'text-slate-600'}>
                      {activeSection.keyNote.desc}
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Interactive Navigation (Prev / Next Step) */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-1">
                <button
                  onClick={handlePrev}
                  disabled={isFirst}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors min-h-[40px] cursor-pointer ${
                    isFirst
                      ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                      : 'border-[#d9d9d9] bg-white text-[#313131] hover:bg-slate-50 hover:border-slate-400'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Sebelumnya</span>
                </button>

                {/* Counter text */}
                <div className="text-xs text-slate-500 font-medium">
                  Bagian <span className="font-bold text-[#313131]">{activeIndex + 1}</span> dari {totalSections}
                </div>

                {!isLast ? (
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-blue-700 transition-colors min-h-[40px] cursor-pointer shadow-xs"
                  >
                    <span>Lanjut</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href={resolveHref(activeSection)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors min-h-[40px] shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mulai Buka Menu</span>
                  </Link>
                )}
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
