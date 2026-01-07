

export interface ReviewIssue {
  id: string;
  type: 'logic' | 'structure' | 'character' | 'language';
  status: 'pending' | 'resolved' | 'ignored';
  chapter: string;
  title: string;
  description: string;
  quote?: string;
  suggestion?: string;
  resolution?: string;
  manuscriptId: string;
  location: string;
}

export interface ReviewStats {
  logic: number;
  structure: number;
  character: number;
  language: number;
}

export interface ReviewProgress {
  percentage: number;
  isRunning: boolean;
}

