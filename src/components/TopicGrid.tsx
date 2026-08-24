import React from 'react';
import { Topic } from '../types';
import { TopicCard } from './TopicCard';

interface TopicGridProps {
  topics: Topic[];
}

export const TopicGrid: React.FC<TopicGridProps> = ({ topics }) => {
  return (
    <section id="biology-topics-section" className="w-full bg-[#FF654F] rounded-3xl sm:rounded-[36px] p-6 sm:p-8 lg:p-10 shadow-lg shadow-orange-500/10 space-y-6 sm:space-y-8">
      {/* Section Header inside Orange Container */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Biology Topics
          </h2>
          <p className="text-sm text-white/85 font-normal mt-1">
            Your progress across Biology topics.
          </p>
        </div>
      </div>

      {/* 3-Column Topic Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </section>
  );
};

