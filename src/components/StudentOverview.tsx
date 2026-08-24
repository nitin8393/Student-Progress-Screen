import React from 'react';
import { StudentInfo } from '../types';
import { formatDate } from '../data/assignmentData';

interface StudentOverviewProps {
  student: StudentInfo;
}

export const StudentOverview: React.FC<StudentOverviewProps> = ({ student }) => {
  const handleScrollToProgress = () => {
    const section = document.getElementById('biology-topics-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="student-overview-hero"
      className="relative w-full overflow-hidden rounded-[24px] sm:rounded-[28px] bg-gradient-to-br from-[#FF654F] via-[#FF6D57] to-[#FF7660] shadow-md shadow-orange-950/5 p-6 sm:p-8 lg:p-10 border border-orange-300/30"
    >
      {/* Subtle Background Geometric & Organic Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft translucent depth rings */}
        <div className="absolute right-[-40px] top-[-50px] w-80 h-80 rounded-full bg-white/[0.08] blur-2xl"></div>
        <div className="absolute right-[25%] bottom-[-60px] w-64 h-64 rounded-full bg-white/[0.07] blur-xl"></div>
        <div className="absolute right-[12%] top-[10%] w-48 h-48 rounded-full border border-white/[0.12]"></div>
        <div className="absolute right-[6%] top-[25%] w-72 h-72 rounded-full border border-white/[0.08]"></div>
        <div className="absolute left-[30%] top-[-20px] w-40 h-40 rounded-full bg-white/[0.04] blur-lg"></div>
      </div>

      {/* Main Grid: Left Content (55%) & Right Illustration (45%) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 items-center gap-6 sm:gap-8 min-h-[220px]">

        {/* LEFT COLUMN: Student Information (approx 55-58% on sm/md/lg) */}
        <div className="sm:col-span-7 lg:col-span-7 flex flex-col justify-center text-left">

          {/* Main Hero Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
            Hello {student.name}! <span className="inline-block hover:rotate-12 transition-transform cursor-default"></span>
          </h1>

          {/* Supporting Subtext with measured vertical rhythm */}
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] lg:text-[16px] text-[#071B3A]/90 font-medium leading-relaxed">
            Here's your progress across Biology topics.
          </p>

          {/* Information Pills with 22-26px deliberate vertical spacing */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 bg-white/[0.88] backdrop-blur-sm text-[#071B3A] px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium shadow-2xs transition-all hover:bg-white">
              <span className="text-xs">📖</span>
              <span>{student.subject} · {student.examBoard}</span>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/[0.88] backdrop-blur-sm text-[#071B3A] px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium shadow-2xs transition-all hover:bg-white">
              <span className="text-xs">📅</span>
              <span>Exam: {formatDate(student.examDate)}</span>
            </div>
          </div>

          {/* CTA Button with measured spacing */}
          <div className="mt-5 sm:mt-6">
            <button
              onClick={handleScrollToProgress}
              className="inline-flex items-center justify-center h-[42px] px-6 rounded-[50px] bg-[#00000] hover:bg-[#00000] active:scale-[0.98] text-white text-[13px] sm:text-[14px] font-semibold tracking-wide shadow-md shadow-navy-950/10 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              View progress
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Senior EdTech Biology Illustration (approx 42-45%) */}
        <div className="sm:col-span-5 lg:col-span-5 flex justify-center sm:justify-end items-center">
          <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[350px] aspect-[16/11]">
            <svg
              viewBox="0 0 400 275"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-sm select-none"
            >
              {/* Background Ambient Aura */}
              <circle cx="270" cy="140" r="95" fill="#FFFFFF" fillOpacity="0.1" />
              <circle cx="250" cy="120" r="65" fill="#FFFFFF" fillOpacity="0.08" />

              {/* FLOATING BIOLOGY ELEMENTS */}

              {/* 1. Decorative DNA Double Helix Motif (Top Left of Illustration) */}
              <g opacity="0.95">
                <path d="M40 45 C60 25, 80 65, 100 45 C120 25, 140 65, 160 45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M40 55 C60 75, 80 35, 100 55 C120 75, 140 35, 160 55" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                {/* Connecting rungs */}
                <line x1="50" y1="41" x2="50" y2="59" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
                <line x1="70" y1="58" x2="70" y2="42" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
                <line x1="90" y1="42" x2="90" y2="58" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
                <line x1="110" y1="58" x2="110" y2="42" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
                <line x1="130" y1="42" x2="130" y2="58" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
                <line x1="150" y1="58" x2="150" y2="42" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
              </g>

              {/* 2. Floating Molecular Atom Structure (Top Right) */}
              <g opacity="0.9">
                <circle cx="345" cy="45" r="7" fill="#FFFFFF" />
                <circle cx="375" cy="65" r="5" fill="#FFFFFF" opacity="0.85" />
                <circle cx="340" cy="80" r="5.5" fill="#FFFFFF" opacity="0.9" />
                <line x1="345" y1="45" x2="375" y2="65" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                <line x1="375" y1="65" x2="340" y2="80" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                <line x1="345" y1="45" x2="340" y2="80" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
              </g>

              {/* 3. Floating Biology Study Flashcard (Mid Left) */}
              <g transform="translate(45, 95) rotate(-8)">
                <rect x="0" y="0" width="44" height="52" rx="7" fill="#FFFFFF" opacity="0.95" />
                {/* Cell cross-section icon inside card */}
                <ellipse cx="22" cy="22" rx="13" ry="9" stroke="#071B3A" strokeWidth="1.8" fill="#FFF0ED" />
                <circle cx="22" cy="22" r="4.5" fill="#FF654F" />
                <circle cx="29" cy="20" r="1.5" fill="#071B3A" />
                <circle cx="16" cy="24" r="1.5" fill="#071B3A" />
                {/* Lined notes */}
                <line x1="9" y1="37" x2="35" y2="37" stroke="#071B3A" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                <line x1="9" y1="43" x2="26" y2="43" stroke="#071B3A" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
              </g>

              {/* 4. Floating Sparkles & Organic Micro-Beads */}
              <path d="M185 28 L187 35 L194 37 L187 39 L185 46 L183 39 L176 37 L183 35 Z" fill="#FFFFFF" opacity="0.85" />
              <path d="M315 25 L316.5 30 L322 31.5 L316.5 33 L315 38 L313.5 33 L308 31.5 L313.5 30 Z" fill="#FFFFFF" opacity="0.8" />
              <circle cx="68" cy="170" r="3" fill="#FFFFFF" opacity="0.6" />
              <circle cx="365" cy="120" r="3.5" fill="#FFFFFF" opacity="0.7" />

              {/* MAIN STUDY DESK SETUP */}

              {/* Desk Metal Frame (Dark Navy) */}
              <line x1="135" y1="165" x2="135" y2="255" stroke="#071B3A" strokeWidth="5" strokeLinecap="round" />
              <line x1="235" y1="165" x2="235" y2="255" stroke="#071B3A" strokeWidth="5" strokeLinecap="round" />
              <line x1="355" y1="165" x2="355" y2="255" stroke="#071B3A" strokeWidth="5" strokeLinecap="round" />
              <line x1="125" y1="255" x2="370" y2="255" stroke="#071B3A" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="135" y1="205" x2="235" y2="205" stroke="#071B3A" strokeWidth="4" strokeLinecap="round" />

              {/* Clean White Desktop Surface with Soft Bevel */}
              <rect x="110" y="155" width="265" height="15" rx="7.5" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3.5" />

              {/* Desk Accessories: Biology Plant in Minimalist Ceramic Pot */}
              <path d="M335 155 L330 130 L352 130 L347 155 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3" />
              {/* Botanical Leaves */}
              <path d="M341 129 Q330 110 334 94 Q346 108 341 129 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="2.5" />
              <path d="M342 128 Q356 112 362 98 Q350 110 342 128 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="2.5" />
              <path d="M339 128 Q318 118 320 102 Q334 115 339 128 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="2.5" />
              <circle cx="341" cy="112" r="2" fill="#071B3A" />

              {/* Open Biology Notebook & Pen on Desk */}
              <path d="M125 155 L155 155 L160 148 L130 148 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="2" />
              <line x1="133" y1="151" x2="143" y2="151" stroke="#FF654F" strokeWidth="2" strokeLinecap="round" />
              <line x1="146" y1="151" x2="156" y2="151" stroke="#071B3A" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

              {/* Sleek Modern Laptop with Biological Graph Interface */}
              {/* Keyboard base */}
              <path d="M165 155 L225 155 L220 147 L170 147 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3" />
              {/* Laptop Screen Bezel */}
              <path d="M160 147 L185 70 L238 70 L218 147 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3.5" />
              {/* Screen Display Glass */}
              <path d="M167 142 L189 77 L231 77 L214 142 Z" fill="#FFF0ED" />
              {/* Biosignal waveform on laptop screen */}
              <path d="M178 112 L188 112 L193 98 L200 122 L206 108 L210 112 L222 112" stroke="#FF654F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

              {/* Modern Study Chair */}
              <path d="M295 120 Q316 120 310 185 Q288 185 288 145 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3.5" />
              <line x1="300" y1="185" x2="300" y2="255" stroke="#071B3A" strokeWidth="4.5" strokeLinecap="round" />

              {/* GCSE STUDENT CHARACTER (Priya) */}

              {/* Legs in Dark Navy Trousers */}
              <path d="M260 188 L285 215 L316 186" stroke="#071B3A" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M285 215 L270 255" stroke="#071B3A" strokeWidth="12" strokeLinecap="round" />
              <path d="M316 186 L332 242" stroke="#071B3A" strokeWidth="12" strokeLinecap="round" />

              {/* White Minimal Sneakers */}
              <rect x="254" y="251" width="26" height="9" rx="4.5" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3" />
              <rect x="328" y="238" width="26" height="9" rx="4.5" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3" />

              {/* Torso & White Top */}
              <path d="M272 126 C272 112 300 112 302 126 L308 186 C294 192 268 192 262 186 Z" fill="#FFFFFF" stroke="#071B3A" strokeWidth="3.5" />

              {/* Coral-Orange Collar / Scarf Accent */}
              <path d="M276 124 Q287 138 298 124" stroke="#FF654F" strokeWidth="3.5" strokeLinecap="round" fill="none" />

              {/* Student's Arm typing on Laptop */}
              <path d="M284 134 L244 150 L204 150" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M284 134 L244 150 L204 150" stroke="#071B3A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              {/* Hand */}
              <circle cx="202" cy="150" r="4.5" fill="#FDD6BA" />

              {/* Neck */}
              <rect x="281" y="100" width="12" height="16" fill="#FDD6BA" />

              {/* Dark Lustrous Hair (Back) */}
              <path d="M265 65 C265 36 312 36 314 72 C314 102 300 110 270 105 Z" fill="#071B3A" />

              {/* Head & Facial Profile */}
              <circle cx="284" cy="72" r="16.5" fill="#FDD6BA" />
              {/* Eyes & Smile */}
              <circle cx="277" cy="70" r="2.2" fill="#071B3A" />
              <circle cx="288" cy="70" r="2.2" fill="#071B3A" />
              <path d="M279 78 Q284 83 289 78" stroke="#071B3A" strokeWidth="2" strokeLinecap="round" fill="none" />

              {/* Hair Front Bangs & Side Flowing Locks */}
              <path d="M268 62 C276 48 299 52 299 62 C289 62 281 69 268 62 Z" fill="#071B3A" />
              <path d="M297 74 C309 84 308 114 294 128" stroke="#071B3A" strokeWidth="9" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
};
