'use client';

import { Navbar } from '@/components/Navbar';

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="bg-slate-900 text-white rounded-2xl p-6">
          <p className="text-xs uppercase tracking-wider text-indigo-300 font-semibold">
            Office Architecture Overview
          </p>
          <h1 className="text-2xl font-bold mt-1">
            Market Research Survey Platform (2-Repo Architecture)
          </h1>
          <p className="text-sm text-slate-300 mt-2">
            Next.js + TypeScript + Redux Slice & Service Layer (-learningFe-)
            connected to Fastify + TypeScript Server (learningBE) + MySQL 8.0.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-semibold text-indigo-600 uppercase">
              1. Frontend Repo (-learningFe-)
            </p>
            <h2 className="text-base font-bold text-slate-900">
              Next.js 15 + TypeScript + Redux Slice
            </h2>
            <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-4">
              <li>UI Pages (Dashboard, Surveys, Quotas)</li>
              <li>Redux Toolkit Slice (surveySlice.ts)</li>
              <li>API Service Layer (surveyService.ts)</li>
              <li>Tailwind CSS responsive layout</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-semibold text-emerald-600 uppercase">
              2. Backend Repo (learningBE)
            </p>
            <h2 className="text-base font-bold text-slate-900">
              Fastify + TypeScript API
            </h2>
            <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-4">
              <li>Routes → Controller → Service → DAO + Helper</li>
              <li>GET /api/dashboard & GET /api/quotas</li>
              <li>GET & POST /api/surveys</li>
              <li>CORS & high-speed JSON responses</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-semibold text-amber-600 uppercase">
              3. Database Layer
            </p>
            <h2 className="text-base font-bold text-slate-900">
              MySQL (testanjali)
            </h2>
            <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-4">
              <li>surveys table</li>
              <li>survey_quotas table</li>
              <li>Auto-created & seeded on startup</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
