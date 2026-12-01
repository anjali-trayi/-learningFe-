import type {
  DashboardData,
  NewSurveyForm,
  Quota,
  Survey,
} from '@/types/survey';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Helper for GET requests against the live backend API
async function getJson<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${endpoint}`);
  }
  return response.json() as Promise<T>;
}

// Service methods used by the Redux slice
export const surveyService = {
  async fetchAllData() {
    const [dashboard, surveys, quotas] = await Promise.all([
      getJson<DashboardData>('/dashboard'),
      getJson<Survey[]>('/surveys'),
      getJson<Quota[]>('/quotas'),
    ]);

    return { dashboard, surveys, quotas, isLiveBackend: true };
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
