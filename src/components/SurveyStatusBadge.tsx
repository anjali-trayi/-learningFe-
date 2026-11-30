import type { SurveyStatus } from '@/types/survey';

const STATUS_STYLES: Record<SurveyStatus, string> = {
  LIVE: 'bg-emerald-50 text-emerald-700',
  COMPLETED: 'bg-indigo-50 text-indigo-700',
  PAUSED: 'bg-amber-50 text-amber-700',
  DRAFT: 'bg-slate-100 text-slate-700',
};

export function SurveyStatusBadge({ status }: { status: SurveyStatus }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[status]}`}>
      {status}
    </span>
  );
}
