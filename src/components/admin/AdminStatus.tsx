import {
  Archive,
  CheckCircle2,
  Clock,
  Eye,
  Inbox,
  Send,
  Star,
  UserCheck,
  XCircle,
} from 'lucide-react';

const STATUS_META: Record<
  string,
  { label: string; colorClass: string; Icon: typeof Inbox }
> = {
  new: {
    label: 'New',
    colorClass: 'text-[#2948D6] dark:text-[#67E8F9]',
    Icon: Inbox,
  },
  reviewing: {
    label: 'Reviewing',
    colorClass: 'text-amber-700 dark:text-amber-400',
    Icon: Eye,
  },
  in_progress: {
    label: 'In Progress',
    colorClass: 'text-amber-700 dark:text-amber-400',
    Icon: Clock,
  },
  quoted: {
    label: 'Quoted',
    colorClass: 'text-violet-700 dark:text-violet-400',
    Icon: Send,
  },
  replied: {
    label: 'Replied',
    colorClass: 'text-emerald-700 dark:text-emerald-400',
    Icon: CheckCircle2,
  },
  shortlisted: {
    label: 'Shortlisted',
    colorClass: 'text-emerald-700 dark:text-emerald-400',
    Icon: Star,
  },
  won: {
    label: 'Won',
    colorClass: 'text-emerald-700 dark:text-emerald-400',
    Icon: CheckCircle2,
  },
  hired: {
    label: 'Hired',
    colorClass: 'text-emerald-700 dark:text-emerald-400',
    Icon: UserCheck,
  },
  rejected: {
    label: 'Rejected',
    colorClass: 'text-rose-700 dark:text-rose-400',
    Icon: XCircle,
  },
  archived: {
    label: 'Archived',
    colorClass: 'text-slate-500 dark:text-slate-400',
    Icon: Archive,
  },
};

export function AdminStatusLabel({ status }: { status: string }) {
  const meta = STATUS_META[status] ?? {
    label: status.replace(/_/g, ' '),
    colorClass: 'text-slate-600 dark:text-slate-400',
    Icon: Clock,
  };
  const { Icon } = meta;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${meta.colorClass}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}

export function formatStatusLabel(status: string): string {
  return STATUS_META[status]?.label ?? status.replace(/_/g, ' ');
}

export function getStatusMeta(status: string) {
  return (
    STATUS_META[status] ?? {
      label: status.replace(/_/g, ' '),
      colorClass: 'text-slate-600 dark:text-slate-400',
      Icon: Clock,
    }
  );
}

