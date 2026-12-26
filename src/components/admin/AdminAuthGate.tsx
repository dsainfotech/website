import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { BrandMark } from '../common/BrandMark';
import { SITE_CONFIG } from '../../data';

export function AdminAuthGate({ children }: { children: ReactNode }) {
  const { user, authReady, isAdmin, adminCheckLoading, authError, signInWithGoogle, signOutUser } =
    useAuth();

  if (!authReady || adminCheckLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC] dark:bg-[#080D1A]">
        <div
          className="h-7 w-7 animate-spin rounded-full border-2 border-slate-300 border-t-[#4169FF] dark:border-white/15 dark:border-t-[#22D3EE]"
          aria-label="Verifying access"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-5 py-12 dark:bg-[#080D1A]">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#0B1020]">
          <div className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
            <BrandMark className="h-6 w-6" />
            <span>{SITE_CONFIG.name}</span>
          </div>

          <h1 className="mt-8 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Admin Workspace
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Sign in with your authorized Google account to review project enquiries, contact
            messages, and career applications.
          </p>

          {authError ? (
            <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
              {authError}
            </p>
          ) : null}

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="mt-6 flex min-h-[44px] w-full items-center justify-center gap-3 rounded-lg bg-[#4169FF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3358E6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4169FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1020]"
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.18v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {SITE_CONFIG.name} website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-5 py-12 dark:bg-[#080D1A]">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#0B1020]">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
            Admin access required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            You are signed in as <span className="font-medium text-slate-900 dark:text-slate-100">{user.email}</span>,
            which is not currently authorized to view enquiries, contact submissions, or applicant
            records.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#4169FF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3358E6] cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
            <Link
              to="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/12 dark:text-slate-200 dark:hover:bg-white/[0.06]"
            >
              Back to site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
