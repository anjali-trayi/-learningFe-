import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  DEFAULT_DASHBOARD,
  SAMPLE_QUOTAS,
  SAMPLE_SURVEYS,
  surveyService,
} from '@/services/surveyService';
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
  isLiveBackend: boolean;
  error: string | null;
}

const initialState: SurveyState = {
  dashboard: DEFAULT_DASHBOARD,
  surveys: SAMPLE_SURVEYS,
  quotas: SAMPLE_QUOTAS,
  isLiveBackend: false,
  error: null,
};

const surveySlice = createSlice({
  name: 'survey',
  initialState,
  reducers: {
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
      state.error = null;
    },

    addSurvey(state, action: PayloadAction<Survey>) {
      state.surveys.unshift(action.payload);
      state.dashboard.totalSurveys += 1;
      state.dashboard.liveSurveys += 1;
      state.error = null;
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setSurveyData, addSurvey, setError } = surveySlice.actions;

// Simple async action to load dashboard, surveys, and quotas
export function loadSurveyData() {
  return async (dispatch: AppDispatch) => {
    const data = await surveyService.fetchAllData();
    dispatch(setSurveyData(data));
  };
}

// Simple async action to create a new survey
export function createNewSurvey(form: NewSurveyForm) {
  return async (dispatch: AppDispatch): Promise<Survey | null> => {
    try {
      dispatch(setError(null));
      const newSurvey = await surveyService.createSurvey(form);
      dispatch(addSurvey(newSurvey));
      return newSurvey;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create survey';
      dispatch(setError(msg));
      return null;
    }
  };
}

export default surveySlice.reducer;
