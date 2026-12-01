'use client';

import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loadSurveyData } from '@/store/surveySlice';

export default function QuotasPage() {
  const dispatch = useAppDispatch();
  const { quotas, loading, error } = useAppSelector((state) => state.survey);

  useEffect(() => {
    dispatch(loadSurveyData());
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Survey Quotas & Respondent Targets
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor city, age, and demographic quota completion across live studies.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
            Could not load live quotas from backend: {error}
          </div>
        )}

        {loading && quotas.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
            Loading live quotas from backend...
          </div>
        ) : quotas.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
            No quotas found in database.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quotas.map((quota) => {
              const pct =
                quota.target > 0
                  ? Math.min(100, Math.round((quota.completed / quota.target) * 100))
                  : 0;
              const isFull = quota.completed >= quota.target;

              return (
                <div
                  key={quota.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-indigo-600">
                      {quota.surveyCode}
                    </span>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                        isFull
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      {isFull ? 'Quota Filled' : 'Collecting'}
                    </span>
                  </div>

                  <h2 className="text-base font-semibold text-slate-900">
                    {quota.segment}
                  </h2>

                  <div>
                    <div className="flex justify-between text-xs text-slate-600 mb-1">
                      <span>{quota.completed} completed</span>
                      <span>Target: {quota.target} ({pct}%)</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isFull ? 'bg-emerald-500' : 'bg-indigo-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
