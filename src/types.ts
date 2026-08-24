export interface DayTask {
  day: number;
  title: string;
  topic: string;
  objective: string;
  guidelines: string[];
  deliverableHint: string;
  sampleUrl: string;
  sampleDescription: string;
}

export interface MentorReview {
  status: 'approved' | 'revision';
  score: number;
  praise: string;
  suggestion: string;
  mentorSummary: string;
  reviewedAt: string;
}

export interface DaySubmission {
  day: number;
  url: string;
  description: string;
  status: 'idle' | 'submitted' | 'approved' | 'revision';
  review?: MentorReview;
  updatedAt?: string;
}

export interface UserProgress {
  studentName: string;
  studentId: string;
  submissions: Record<number, DaySubmission>;
  completedDaysCount: number;
  isCertified: boolean;
  certificateId?: string;
  certifiedAt?: string;
}
