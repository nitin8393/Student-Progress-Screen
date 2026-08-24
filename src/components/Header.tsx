import React from 'react';
import { StudentInfo } from '../types';

interface HeaderProps {
  student: StudentInfo;
}

export const Header: React.FC<HeaderProps> = ({ student }) => {
  return (
    <header className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm px-5 py-4 sm:px-8 sm:py-5 flex items-center justify-between transition-all">
      {/* Brand / Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl sm:rounded-2xl bg-[#FF654F] flex items-center justify-center text-white shadow-xs">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
              Study<span className="text-[#FF654F]">Flow</span>
            </span>
            <span className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200/60">
              {student.subject}
            </span>
          </div>
        </div>
      </div>

      {/* Student Profile Info */}
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <div className="text-sm font-semibold text-slate-900">{student.name}</div>
          <div className="text-xs text-slate-500 font-normal">{student.subject} · {student.examBoard}</div>
        </div>
        <div className="w-10 h-10 rounded-xl sm:rounded-2xl bg-[#FFF0ED] border border-orange-100 text-[#FF654F] font-bold text-sm flex items-center justify-center shadow-xs">
          {student.name.charAt(0)}
        </div>
      </div>
    </header>
  );
};

