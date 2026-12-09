export type CourseSectionId = 'inicio' | 'sem-1' | 'sem-2' | 'sem-3' | 'sem-4' | 'sem-5' | 'sem-6' | 'sem-7';

export interface WeeklyModule {
  id: CourseSectionId;
  navLabel: string;
  weekNumber: number | null;
  unitLabel: string;
  title: string;
  objectives: string[];
  contents: string[];
  activitySummary: string;
  xpReward: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface CourseInfoData {
  courseTitle: string;
  code: string;
  cycle: string;
  period: string;
  career: string;
  teachers: string;
  teacherBio: string[];
  rubricRows: {
    partial: string;
    mgmt1: string;
    mgmt2: string;
    tests: string;
    totalWeight: string;
  }[];
  resources: { label: string; detail: string }[];
}

export interface UserAccount {
  password: string;
  completedWeeks: CourseSectionId[];
}