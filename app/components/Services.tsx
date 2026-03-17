"use client";
import { useRef, useState, useEffect, useCallback } from "react";

const services = [
  {
    icon: "🏋️", tag: "Strength", title: "Weight Training",
    desc: "Build muscle and increase strength with our fully equipped free weights area and guided programs.",
    color: "from-primary/20 to-primary/5", border: "hover:border-primary/60", accent: "bg-primary/20",
  },
  {
    icon: "👤", tag: "1-on-1", title: "Personal Training",
    desc: "One-on-one sessions with certified trainers who design a plan specifically for your goals.",
    color: "from-accent/20 to-accent/5", border: "hover:border-accent/60", accent: "bg-accent/20",
  },
  {
    icon: "🚴", tag: "Cardio", title: "Cardio Programs",
    desc: "Boost endurance and burn calories with structured cardio routines on premium machines.",
    color: "from-blue-500/20 to-blue-500/5", border: "hover:border-blue-500/60", accent: "bg-blue-500/20",
  },
  {
    icon: "💪", tag: "Athletic", title: "Strength & Conditioning",
    desc: "Functional training programs that improve overall athletic performance and body composition.",
    color: "from-purple-500/20 to-purple-500/5", border: "hover:border-purple-500/60", accent: "bg-purple-500/20",
  },
  {
    icon: "🔥", tag: "Fat Loss", title: "Fat Loss Program",
    desc: "Science-backed fat loss protocols combining nutrition guidance and high-intensity workouts.",
    color: "from-orange-500/20 to-orange-500/5", border: "hover:border-orange-500/60", accent: "bg-orange-500/20",
  },
  {
    icon: "🏆", tag: "Elite", title: "Bodybuilding Coaching",
    desc: "Competition-level coaching for those looking to sculpt a stage-ready physique.",
    color: "from-green-500/20 to-green-500/5", border: "hover:border-green-500/60", accent: "bg-green-500/20",
  },
];

export default function Services() {
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(3);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef(0);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalSlides = services.length - perView;
  const clamp = (v: number) => Math.max(0, Math.min(v, totalSlides));

  const prev = useCallback(() => setCurrent((c) => clamp(c - 1)), [totalSlides]);
  const next = useCallback(() => setCurrent((c) => clamp(c + 1)), [totalSlides]);

  useEffect(() => { setCurrent((c) => clamp(c)); }, [perView]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const onDragStart = (clientX: number) => { setDragging(true); dragStart.current = clientX; };
  const onDragEnd = (clientX: number) => {
    if (!dragging) return;
    setDragging(false);
    const delta = dragStart.current - clientX;
    if (delta > 50) next();
    else if (delta < -50) prev();
  };

  const offset = (current * 100) / perView;

  return (
    <section id="services" className="py-16 sm:py-24 bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10 sm:mb-14">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm">What We Offer</span>
            <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white mt-1 leading-none">
              Our <span className="text-primary">Programs</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-md text-sm sm:text-base">
              Comprehensive fitness programs designed for every level — from beginners to elite athletes.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-gray-500 text-sm font-semibold tabular-nums">
              {String(current + 1).padStart(2, "0")} / {String(totalSlides + 1).padStart(2, "0")}
            </span>
            <button onClick={prev} disabled={current === 0} aria-label="Previous"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button onClick={next} disabled={current === totalSlides} aria-label="Next"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary flex items-center justify-center text-white hover:bg-red-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
          onMouseDown={(e) => onDragStart(e.clientX)}
          onMouseUp={(e) => onDragEnd(e.clientX)}
          onMouseLeave={(e) => onDragEnd(e.clientX)}
          onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
          onTouchEnd={(e) => onDragEnd(e.changedTouches[0].clientX)}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${offset}%)` }}
          >
            {services.map(({ icon, tag, title, desc, color, border, accent }) => (
              <div
                key={title}
                className="flex-shrink-0 px-2 sm:px-3"
                style={{ width: `${100 / perView}%` }}
              >
                <div className={`group relative bg-secondary border border-white/10 ${border} rounded-2xl p-5 sm:p-8 h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
                  <div className="relative flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 ${accent} rounded-xl flex items-center justify-center text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-110`}>
                      {icon}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-500 border border-white/10 rounded-full px-3 py-1">{tag}</span>
                  </div>
                  <div className="relative">
                    <h3 className="font-bebas text-xl sm:text-2xl text-white tracking-wide mb-2">{title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                  </div>
                  <div className="relative mt-6 sm:mt-8 flex items-center gap-2 text-gray-500 group-hover:text-primary transition-colors duration-200">
                    <span className="text-xs font-bold uppercase tracking-widest">Learn More</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8 sm:mt-10">
          {Array.from({ length: totalSlides + 1 }).map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-8 h-2 bg-primary" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
