'use client';

import { useEffect } from 'react';
import { CreateSurveyForm } from '@/components/CreateSurveyForm';
import { Navbar } from '@/components/Navbar';
import { SurveyStatusBadge } from '@/components/SurveyStatusBadge';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loadSurveyData } from '@/store/surveySlice';

export default function SurveysPage() {
  const dispatch = useAppDispatch();
  const { surveys, loading, error } = useAppSelector((state) => state.survey);

  useEffect(() => {
    dispatch(loadSurveyData());
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Surveys</h1>
          <p className="text-sm text-slate-500 mt-1">
            Create new market research surveys and monitor active fieldwork.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
            Could not load live surveys from backend: {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CreateSurveyForm />

          <div className="lg:col-span-2 space-y-4">
            {loading && surveys.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
                Loading live surveys from backend...
              </div>
            ) : surveys.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
                No surveys found in database. Use the form on the left to launch a survey.
              </div>
            ) : (
              surveys.map((survey) => {
                const progress =
                  survey.targetResponses > 0
                    ? Math.min(
                        100,
                        Math.round((survey.completedResponses / survey.targetResponses) * 100)
                      )
                    : 0;

                return (
                  <div
                    key={survey.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-mono font-semibold text-indigo-600">
                          {survey.code}
                        </span>
                        <h3 className="text-base font-semibold text-slate-900">{survey.title}</h3>
                        <p className="text-xs text-slate-500">
                          Client: {survey.clientName} · Method: {survey.method}
                        </p>
                      </div>
                      <SurveyStatusBadge status={survey.status} />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-600 mb-1">
                        <span>
                          Completes: {survey.completedResponses} / {survey.targetResponses}
                        </span>
                        <span>
                          IR: {survey.incidenceRate}% · Closes {survey.closeDate}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
