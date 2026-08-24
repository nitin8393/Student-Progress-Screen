import React from 'react';
import { Topic } from '../types';
import { formatDate, isTopicNotStarted } from '../data/assignmentData';

interface TopicCardProps {
  topic: Topic;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const notStarted = isTopicNotStarted(topic);

  return (
    <div className="bg-white rounded-[24px] p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full min-h-[230px]">
      {/* Top: Topic Name & Pill Badges */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight leading-snug">
          {topic.name}
        </h3>

        {/* Small Rounded Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          {notStarted ? (
            <>
              <span className="bg-[#F1F5F9] text-slate-600 px-3 py-0.5 rounded-full text-[11px] font-medium">
                Not started
              </span>
              <span className="bg-[#F1F5F9] text-slate-500 px-3 py-0.5 rounded-full text-[11px] font-medium">
                0 questions
              </span>
            </>
          ) : (
            <>
              <span className="bg-[#FFF0ED] text-[#FF654F] px-3 py-0.5 rounded-full text-[11px] font-medium">
                {topic.mastery}% mastery
              </span>
              <span className="bg-[#FFF0ED] text-[#E04D38] px-3 py-0.5 rounded-full text-[11px] font-medium">
                {topic.questionsAttempted} questions
              </span>
            </>
          )}
        </div>
      </div>

      {/* Middle: Large Mastery Number + Thin Coral Progress Bar */}
      <div className="my-4">
        {notStarted ? (
          <div>
            <div className="text-base sm:text-lg font-medium text-slate-400 tracking-tight">
              Not started
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2.5"></div>
          </div>
        ) : (
          <div>
            <div className="text-lg sm:text-xl font-medium text-slate-900 tracking-tight">
              <span>{topic.mastery}%</span>{' '}
              <span className="text-sm font-normal text-slate-500">mastery</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FF654F] transition-all duration-500"
                style={{ width: `${topic.mastery}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Information Area */}
      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-normal">
        <div>
          <span>{topic.questionsAttempted} questions attempted</span>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-slate-400 block font-normal leading-none mb-0.5">Last studied</span>
          <span className="font-medium text-slate-700 text-xs">
            {formatDate(topic.lastStudied)}
          </span>
        </div>
      </div>
    </div>
  );
};

