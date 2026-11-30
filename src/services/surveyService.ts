import type {
  DashboardData,
  NewSurveyForm,
  Quota,
  Survey,
} from '@/types/survey';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Sample data shown automatically if backend server is offline
export const SAMPLE_SURVEYS: Survey[] = [
  {
    id: 1,
    code: 'SRV-101',
    title: 'Urban Beverage Taste & Usage Survey',
    clientName: 'Verve Drinks',
    method: 'Online (CAWI)',
    status: 'LIVE',
    targetResponses: 1000,
    completedResponses: 780,
    incidenceRate: 68,
    closeDate: '2026-12-15',
  },
  {
    id: 2,
    code: 'SRV-102',
    title: 'Digital Payments & UPI Trust Study',
    clientName: 'FinAxis Bank',
    method: 'Online (CAWI)',
    status: 'LIVE',
    targetResponses: 800,
    completedResponses: 510,
    incidenceRate: 55,
    closeDate: '2026-12-20',
  },
  {
    id: 3,
    code: 'SRV-103',
    title: 'Quick-Commerce Grocery Delivery Feedback',
    clientName: 'SwiftCart',
    method: 'Field (CAPI)',
    status: 'COMPLETED',
    targetResponses: 600,
    completedResponses: 600,
    incidenceRate: 74,
    closeDate: '2026-11-25',
  },
];

export const SAMPLE_QUOTAS: Quota[] = [
  { id: 1, surveyCode: 'SRV-101', segment: 'Delhi NCR (Age 18-34)', target: 400, completed: 350 },
  { id: 2, surveyCode: 'SRV-101', segment: 'Mumbai & Pune (Age 18-34)', target: 350, completed: 350 },
  { id: 3, surveyCode: 'SRV-102', segment: 'Bengaluru Working Professionals', target: 400, completed: 260 },
  { id: 4, surveyCode: 'SRV-102', segment: 'Tier-2 Cities (Jaipur / Indore)', target: 400, completed: 250 },
];

export const DEFAULT_DASHBOARD: DashboardData = {
  totalSurveys: SAMPLE_SURVEYS.length,
  liveSurveys: 2,
  totalCompletes: 1890,
  avgIncidenceRate: 66,
};

// Helper for GET requests with clean fallback
async function getJson<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

// Service methods used by the Redux slice
export const surveyService = {
  async fetchAllData() {
    try {
      const [dashboard, surveys, quotas] = await Promise.all([
        getJson<DashboardData>('/dashboard'),
        getJson<Survey[]>('/surveys'),
        getJson<Quota[]>('/quotas'),
      ]);

      return { dashboard, surveys, quotas, isLiveBackend: true };
    } catch {
      return {
        dashboard: DEFAULT_DASHBOARD,
        surveys: SAMPLE_SURVEYS,
        quotas: SAMPLE_QUOTAS,
        isLiveBackend: false,
      };
    }
  },

  async createSurvey(form: NewSurveyForm): Promise<Survey> {
    const response = await fetch(`${API_URL}/surveys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      throw new Error('Could not save survey. Check that learningBE is running.');
    }

    return response.json() as Promise<Survey>;
  },
};
