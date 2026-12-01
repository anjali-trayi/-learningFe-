'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { StatCard } from '@/components/StatCard';
import { SurveyStatusBadge } from '@/components/SurveyStatusBadge';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loadSurveyData } from '@/store/surveySlice';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { dashboard, surveys, loading, error } = useAppSelector((state) => state.survey);

  useEffect(() => {
    dispatch(loadSurveyData());
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Survey Research Dashboard
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Track live surveys, respondent completes, and incidence rates.
            </p>
          </div>
          <Link
            href="/surveys"
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
          >
            + Launch New Survey
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
            Could not load live data from backend: {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Surveys" value={dashboard.totalSurveys} subtitle="All client projects" />
          <StatCard title="Live Fieldwork" value={dashboard.liveSurveys} subtitle="Collecting responses" />
          <StatCard title="Verified Completes" value={dashboard.totalCompletes.toLocaleString()} subtitle="Completed interviews" />
          <StatCard title="Avg. Incidence Rate" value={`${dashboard.avgIncidenceRate}%`} subtitle="Qualified respondents" />
        </div>

        {/* Surveys Table */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">Active & Recent Surveys</h2>
            <Link href="/surveys" className="text-sm font-medium text-indigo-600 hover:underline">
              View all →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase">
                  <th className="pb-3 font-medium">Code</th>
                  <th className="pb-3 font-medium">Survey Title</th>
                  <th className="pb-3 font-medium">Client</th>
                  <th className="pb-3 font-medium">Method</th>
                  <th className="pb-3 font-medium">Completes</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading && surveys.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-slate-500">
                      Loading live surveys from backend...
                    </td>
                  </tr>
                ) : surveys.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-slate-500">
                      No surveys found in database. Launch a new survey to get started.
                    </td>
                  </tr>
                ) : (
                  surveys.map((survey) => {
                    const pct =
                      survey.targetResponses > 0
                        ? Math.min(
                            100,
                            Math.round((survey.completedResponses / survey.targetResponses) * 100)
                          )
                        : 0;
                    return (
                      <tr key={survey.id} className="hover:bg-slate-50">
                        <td className="py-3 font-mono text-xs font-semibold text-indigo-600">{survey.code}</td>
                        <td className="py-3 font-medium text-slate-900">{survey.title}</td>
                        <td className="py-3 text-slate-600">{survey.clientName}</td>
                        <td className="py-3 text-slate-600">{survey.method}</td>
                        <td className="py-3 text-slate-700">
                          {survey.completedResponses} / {survey.targetResponses} ({pct}%)
                        </td>
                        <td className="py-3">
                          <SurveyStatusBadge status={survey.status} />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
