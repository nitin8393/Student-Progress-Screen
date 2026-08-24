export interface Topic {
  id: number;
  name: string;
  mastery: number;
  questionsAttempted: number;
  lastStudied: string | null;
}

export interface StudentInfo {
  name: string;
  subject: string;
  examBoard: string;
  examDate: string;
}

export interface AssignmentData {
  student: StudentInfo;
  topics: Topic[];
}
