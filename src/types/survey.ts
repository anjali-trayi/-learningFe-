export type SurveyStatus = 'LIVE' | 'PAUSED' | 'COMPLETED' | 'DRAFT';

export type SurveyMethod = 'Online (CAWI)' | 'Phone (CATI)' | 'Field (CAPI)';

export interface Survey {
  id: number;
  code: string;
  title: string;
  clientName: string;
  method: SurveyMethod;
  status: SurveyStatus;
  targetResponses: number;
  completedResponses: number;
  incidenceRate: number;
  closeDate: string;
}

export interface Quota {
  id: number;
  surveyCode: string;
  segment: string;
  target: number;
  completed: number;
}

export interface DashboardData {
  totalSurveys: number;
  liveSurveys: number;
  totalCompletes: number;
  avgIncidenceRate: number;
}

export interface NewSurveyForm {
  title: string;
  clientName: string;
  method: SurveyMethod;
  targetResponses: number;
  incidenceRate: number;
  closeDate: string;
}
