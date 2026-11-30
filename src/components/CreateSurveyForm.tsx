'use client';

import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createNewSurvey } from '@/store/surveySlice';
import type { NewSurveyForm, SurveyMethod } from '@/types/survey';

const INITIAL_FORM: NewSurveyForm = {
  title: '',
  clientName: '',
  method: 'Online (CAWI)',
  targetResponses: 500,
  incidenceRate: 60,
  closeDate: '2026-12-30',
};

export function CreateSurveyForm() {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.survey.error);

  const [form, setForm] = useState<NewSurveyForm>(INITIAL_FORM);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccessMsg(null);

    const created = await dispatch(createNewSurvey(form));
    if (created) {
      setForm(INITIAL_FORM);
      setSuccessMsg(`Survey "${created.title}" launched!`);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 h-fit"
    >
      <h2 className="text-base font-semibold text-slate-900">Create New Survey</h2>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Survey Title
        </label>
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="e.g. FMCG Brand Awareness Q1"
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Client Name
        </label>
        <input
          required
          value={form.clientName}
          onChange={(e) => setForm({ ...form, clientName: e.target.value })}
          placeholder="e.g. Acme Consumer"
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Survey Method
        </label>
        <select
          value={form.method}
          onChange={(e) => setForm({ ...form, method: e.target.value as SurveyMethod })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
        >
          <option value="Online (CAWI)">Online (CAWI)</option>
          <option value="Phone (CATI)">Phone (CATI)</option>
          <option value="Field (CAPI)">Field (CAPI)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Target (N)
          </label>
          <input
            type="number"
            min={50}
            value={form.targetResponses}
            onChange={(e) => setForm({ ...form, targetResponses: Number(e.target.value) })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Est. IR (%)
          </label>
          <input
            type="number"
            min={5}
            max={100}
            value={form.incidenceRate}
            onChange={(e) => setForm({ ...form, incidenceRate: Number(e.target.value) })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Close Date
        </label>
        <input
          type="date"
          required
          value={form.closeDate}
          onChange={(e) => setForm({ ...form, closeDate: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
      >
        Launch Survey
      </button>

      {successMsg && (
        <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg">
          {successMsg}
        </p>
      )}
      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-2.5 rounded-lg">
          {error}
        </p>
      )}
    </form>
  );
}
