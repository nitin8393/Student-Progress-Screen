import { AssignmentData, Topic } from '../types';

/**
 * EXACT ASSIGNMENT DATA
 * As provided in the Udhi Technologies Frontend Developer Intern Assignment.
 * Shape is strictly preserved.
 */
export const assignmentData: AssignmentData = {
  student: {
    name: "Priya",
    subject: "Biology",
    examBoard: "AQA",
    examDate: "2027-05-18"
  },
  topics: [
    {
      id: 1,
      name: "Cell Structure",
      mastery: 92,
      questionsAttempted: 40,
      lastStudied: "2026-08-19"
    },
    {
      id: 2,
      name: "Cell Division",
      mastery: 71,
      questionsAttempted: 28,
      lastStudied: "2026-08-14"
    },
    {
      id: 3,
      name: "Transport in Cells",
      mastery: 45,
      questionsAttempted: 12,
      lastStudied: "2026-07-30"
    },
    {
      id: 4,
      name: "Photosynthesis",
      mastery: 88,
      questionsAttempted: 35,
      lastStudied: "2026-08-20"
    },
    {
      id: 5,
      name: "Respiration",
      mastery: 23,
      questionsAttempted: 6,
      lastStudied: "2026-06-11"
    },
    {
      id: 6,
      name: "Homeostasis",
      mastery: 0,
      questionsAttempted: 0,
      lastStudied: null
    },
    {
      id: 7,
      name: "Inheritance",
      mastery: 0,
      questionsAttempted: 0,
      lastStudied: null
    },
    {
      id: 8,
      name: "Ecology",
      mastery: 58,
      questionsAttempted: 19,
      lastStudied: "2026-08-02"
    }
  ]
};

/**
 * Format date string into UK format (e.g. 19 Aug 2026 or 18 May 2027)
 */
export function formatDate(dateString: string | null): string {
  if (!dateString) return 'Not started';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function isTopicNotStarted(topic: Topic): boolean {
  return topic.lastStudied === null && topic.mastery === 0 && topic.questionsAttempted === 0;
}
