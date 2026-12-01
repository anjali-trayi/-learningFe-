import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { surveyService } from '@/services/surveyService';
import type {
  DashboardData,
  NewSurveyForm,
  Quota,
  Survey,
} from '@/types/survey';
import type { AppDispatch } from './store';

interface SurveyState {
  dashboard: DashboardData;
  surveys: Survey[];
  quotas: Quota[];
  loading: boolean;
  isLiveBackend: boolean;
  error: string | null;
}

const EMPTY_DASHBOARD: DashboardData = {
  totalSurveys: 0,
  liveSurveys: 0,
  totalCompletes: 0,
  avgIncidenceRate: 0,
};

const initialState: SurveyState = {
  dashboard: EMPTY_DASHBOARD,
  surveys: [],
  quotas: [],
  loading: false,
  isLiveBackend: false,
  error: null,
};

const surveySlice = createSlice({
  name: 'survey',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    setSurveyData(
      state,
      action: PayloadAction<{
        dashboard: DashboardData;
        surveys: Survey[];
        quotas: Quota[];
        isLiveBackend: boolean;
      }>
    ) {
      state.dashboard = action.payload.dashboard;
      state.surveys = action.payload.surveys;
      state.quotas = action.payload.quotas;
      state.isLiveBackend = action.payload.isLiveBackend;
      state.loading = false;
      state.error = null;
    },

    setBackendOffline(state, action: PayloadAction<string>) {
      state.dashboard = EMPTY_DASHBOARD;
      state.surveys = [];
      state.quotas = [];
      state.isLiveBackend = false;
      state.loading = false;
      state.error = action.payload;
    },

    addSurvey(state, action: PayloadAction<Survey>) {
      state.surveys.unshift(action.payload);
      state.dashboard.totalSurveys += 1;
      if (action.payload.status === 'LIVE') {
        state.dashboard.liveSurveys += 1;
      }
      state.error = null;
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setLoading, setSurveyData, setBackendOffline, addSurvey, setError } =
  surveySlice.actions;

// Async action to load live dashboard, surveys, and quotas from backend
export function loadSurveyData() {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const data = await surveyService.fetchAllData();
      dispatch(setSurveyData(data));
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to fetch live data from backend.';
      dispatch(setBackendOffline(msg));
    }
  };
}

// Async action to create a new survey and refresh live backend metrics
export function createNewSurvey(form: NewSurveyForm) {
  return async (dispatch: AppDispatch): Promise<Survey | null> => {
    try {
      dispatch(setError(null));
      const newSurvey = await surveyService.createSurvey(form);
      dispatch(addSurvey(newSurvey));
      await dispatch(loadSurveyData());
      return newSurvey;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create survey';
      dispatch(setError(msg));
      return null;
    }
  };
}

export default surveySlice.reducer;
