/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { assignmentData } from './data/assignmentData';
import { Header } from './components/Header';
import { StudentOverview } from './components/StudentOverview';
import { ProgressOverview } from './components/ProgressOverview';
import { TopicGrid } from './components/TopicGrid';

export default function App() {
  const { student, topics } = assignmentData;

  return (
    <div className="min-h-screen bg-[#F0F4F8] py-4 sm:py-6 lg:py-8 px-3 sm:px-6 lg:px-8 font-sans text-slate-800 antialiased selection:bg-[#FFF0ED] selection:text-[#FF654F]">
      {/* Centered Dashboard Container */}
      <div className="max-w-[1240px] mx-auto bg-[#F8FAFC] rounded-3xl sm:rounded-[36px] shadow-xl shadow-slate-300/20 border border-slate-200/80 p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-7">
        
        {/* 1. Header */}
        <Header student={student} />

        {/* 2. Student Overview */}
        <StudentOverview student={student} />

        {/* 3. Progress Overview */}
        <ProgressOverview topics={topics} />

        {/* 4. Biology Topics Grid */}
        <TopicGrid topics={topics} />

      </div>
    </div>
  );
}
