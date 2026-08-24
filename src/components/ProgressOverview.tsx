import React from 'react';
import { Topic } from '../types';
import { formatDate, isTopicNotStarted } from '../data/assignmentData';
import { 
  Microscope, 
  GitFork, 
  ArrowUpDown, 
  SunMedium, 
  Flame, 
  Scale, 
  Dna, 
  Trees,
  ArrowUpRight 
} from 'lucide-react';

interface ProgressOverviewProps {
  topics: Topic[];
}

interface CardStyleConfig {
  bgColor: string;
  borderColor: string;
  icon: React.ElementType;
}

// Custom curated pastel palette inspired by reference Image 1
const TOPIC_STYLES: Record<number, CardStyleConfig> = {
  1: {
    // Cell Structure: Warm peach / apricot
    bgColor: 'bg-[#FEDAC7]',
    borderColor: 'border-[#F8CBB4]',
    icon: Microscope,
  },
  2: {
    // Cell Division: Soft periwinkle / lavender
    bgColor: 'bg-[#D6E3FC]',
    borderColor: 'border-[#C4D6F8]',
    icon: GitFork,
  },
  3: {
    // Transport in Cells: Soft powder blue
    bgColor: 'bg-[#CCE4FD]',
    borderColor: 'border-[#B8D7FA]',
    icon: ArrowUpDown,
  },
  4: {
    // Photosynthesis: Soft buttercup yellow / warm cream
    bgColor: 'bg-[#FDE7B4]',
    borderColor: 'border-[#F8DA9C]',
    icon: SunMedium,
  },
  5: {
    // Respiration: Soft salmon / coral blush
    bgColor: 'bg-[#FDCFBE]',
    borderColor: 'border-[#F7BC9E]',
    icon: Flame,
  },
  6: {
    // Homeostasis (Not started): Soft sage / mint
    bgColor: 'bg-[#D8ECE1]',
    borderColor: 'border-[#C2DFCD]',
    icon: Scale,
  },
  7: {
    // Inheritance (Not started): Soft lilac / mauve
    bgColor: 'bg-[#E5DCF9]',
    borderColor: 'border-[#D4C7F3]',
    icon: Dna,
  },
  8: {
    // Ecology: Soft warm cantaloupe
    bgColor: 'bg-[#FED8C3]',
    borderColor: 'border-[#F8C6AD]',
    icon: Trees,
  },
};

export const ProgressOverview: React.FC<ProgressOverviewProps> = ({ topics }) => {
  return (
    <section className="w-full space-y-4">
      {/* Section Header */}
      <div>
        <h2 className="text-2xl sm:text-[26px] font-bold text-[#071B3A] tracking-tight">
          Biology Progress
        </h2>
        <p className="text-sm text-slate-500 font-normal mt-0.5">
          Topic mastery overview
        </p>
      </div>

      {/* 4 Cards per row on Desktop (2 rows total), 2 on Tablet, 1 on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4.5">
        {topics.map((topic) => {
          const notStarted = isTopicNotStarted(topic);
          const style = TOPIC_STYLES[topic.id] || {
            bgColor: 'bg-[#FEDAC7]',
            borderColor: 'border-[#F8CBB4]',
            icon: Microscope,
          };
          const IconComponent = style.icon;

          return (
            <div
              key={topic.id}
              className={`group relative ${style.bgColor} border ${style.borderColor} rounded-[22px] p-5 flex flex-col justify-between min-h-[168px] sm:min-h-[172px] transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer select-none`}
            >
              {/* Top Row: Category Icon (Left) & Minimal Action Arrow (Right) */}
              <div className="flex items-center justify-between">
                {/* Topic Icon in Soft Translucent Circle */}
                <div className="w-8 h-8 rounded-full bg-white/70 backdrop-blur-xs flex items-center justify-center text-[#071B3A] shadow-2xs">
                  <IconComponent size={16} strokeWidth={2.2} />
                </div>

                {/* Minimal Arrow Button */}
                <div className="w-7 h-7 rounded-full bg-white/40 group-hover:bg-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex items-center justify-center text-[#071B3A]/70 group-hover:text-[#071B3A]">
                  <ArrowUpRight size={14} strokeWidth={2.4} />
                </div>
              </div>

              {/* Middle: Topic Name */}
              <div className="my-auto pt-2 pb-1">
                <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#071B3A] tracking-tight leading-snug">
                  {topic.name}
                </h3>
              </div>

              {/* Metric & Progress Indicator */}
              <div className="space-y-1.5">
                {notStarted ? (
                  <div className="text-[19px] sm:text-[20px] font-bold text-[#071B3A]/65 tracking-tight leading-none">
                    Not started
                  </div>
                ) : (
                  <div className="flex items-baseline justify-between">
                    <span className="text-[28px] sm:text-[30px] font-bold text-[#071B3A] tracking-tight leading-none">
                      {topic.mastery}%
                    </span>
                  </div>
                )}

                {/* Thin, rounded progress indicator */}
                <div className="w-full bg-black/[0.07] rounded-full h-1.5 overflow-hidden">
                  {!notStarted ? (
                    <div
                      className="h-full rounded-full bg-[#FF654F] transition-all duration-500"
                      style={{ width: `${topic.mastery}%` }}
                    />
                  ) : null}
                </div>
              </div>

              {/* Bottom: Compact Supporting Information */}
              <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-medium text-[#071B3A]/75 leading-none">
                <span>{topic.questionsAttempted} questions</span>
                <span className="truncate ml-2">
                  {notStarted ? 'Not started' : formatDate(topic.lastStudied)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
