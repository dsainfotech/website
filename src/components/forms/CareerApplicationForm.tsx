import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';
import { useSubmitCareerApplicationMutation } from '../../services/contactApi';
import { CAREER_ROLES, SITE_CONFIG } from '../../data';
import { VALIDATION_LIMITS } from '../../config/validation';
import { Button } from '../ui/Button';

const applicationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.fullName.min, 'Please enter your full name')
    .max(VALIDATION_LIMITS.fullName.max, `Full name must be ${VALIDATION_LIMITS.fullName.max} characters or fewer`),
  email: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.email.min, 'Please enter a valid email address')
    .max(VALIDATION_LIMITS.email.max, `Email must be ${VALIDATION_LIMITS.email.max} characters or fewer`)
    .regex(VALIDATION_LIMITS.email.pattern, 'Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .max(VALIDATION_LIMITS.phone.max, `Phone must be ${VALIDATION_LIMITS.phone.max} characters or fewer`)
    .optional(),
  role: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.role.min, 'Please select a role or open application')
    .max(VALIDATION_LIMITS.role.max, `Role must be ${VALIDATION_LIMITS.role.max} characters or fewer`),
  portfolioUrl: z
    .string()
    .trim()
    .max(VALIDATION_LIMITS.portfolioUrl.max, `URL must be ${VALIDATION_LIMITS.portfolioUrl.max} characters or fewer`)
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val),
      'Include a full link starting with https:// or http://'
    )
    .optional(),
  message: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.message.minLong, 'Share a short note on what you have built (20+ characters)')
    .max(VALIDATION_LIMITS.message.max, `Message must be ${VALIDATION_LIMITS.message.max} characters or fewer`),
});

type ApplicationValues = z.infer<typeof applicationSchema>;

interface CareerApplicationFormProps {
  selectedRole: string;
  roles?: { id: string; title: string }[];
}

export function CareerApplicationForm({ selectedRole, roles = CAREER_ROLES }: CareerApplicationFormProps) {
  const [submitCareerApplication, { isLoading, isSuccess, data, error, reset: resetMutation }] =
    useSubmitCareerApplicationMutation();

  const roleOptions = Array.from(
    new Map(
      [
        ...roles.map((r) => [r.title, r.id] as const),
        ...(selectedRole &&
        selectedRole !== SITE_CONFIG.legal.openApplicationLabel &&
        !roles.some((r) => r.title === selectedRole)
          ? ([[selectedRole, 'selected-role']] as const)
          : []),
      ]
    ).entries()
  ).map(([title, id]) => ({ id, title }));

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      role: selectedRole || SITE_CONFIG.legal.openApplicationLabel,
    },
  });

  useEffect(() => {
    if (selectedRole) {
      setValue('role', selectedRole, { shouldValidate: false });
    }
  }, [selectedRole, setValue]);

  const onSubmit = async (values: ApplicationValues) => {
    const normalizedPortfolio = values.portfolioUrl
      ? values.portfolioUrl.replace(/^https?:\/\//i, (scheme) => scheme.toLowerCase())
      : undefined;
    const res = await submitCareerApplication({
      fullName: values.fullName,
      email: values.email,
      phone: values.phone || undefined,
      role: values.role,
      portfolioUrl: normalizedPortfolio,
      message: values.message,
    });
    if ('data' in res) {
      reset({
        fullName: '',
        email: '',
        phone: '',
        role: SITE_CONFIG.legal.openApplicationLabel,
        portfolioUrl: '',
        message: '',
      });
    }
  };

  if (isSuccess && data) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-white/10 dark:bg-[#0B1020]">
        <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Application Received
          </h3>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
          {data.message}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => resetMutation()}
          >
            Submit Another Application
          </Button>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Ref: {data.id}
          </span>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base sm:text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#4169FF] focus:outline-none focus:ring-2 focus:ring-[#4169FF]/20 dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100 dark:placeholder:text-slate-500';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-name" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Full Name *
          </label>
          <input
            id="career-name"
            type="text"
            maxLength={VALIDATION_LIMITS.fullName.max}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            {...register('fullName')}
            className={inputClass}
          />
          {errors.fullName ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.fullName.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-email" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Email Address *
          </label>
          <input
            id="career-email"
            type="email"
            maxLength={VALIDATION_LIMITS.email.max}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className={inputClass}
          />
          {errors.email ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-role" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Role *
          </label>
          <select
            id="career-role"
            aria-invalid={Boolean(errors.role)}
            {...register('role')}
            className={inputClass}
          >
            <option value={SITE_CONFIG.legal.openApplicationLabel}>
              {SITE_CONFIG.legal.openApplicationLabel}
            </option>
            {roleOptions.map((r) => (
              <option key={r.id} value={r.title}>
                {r.title}
              </option>
            ))}
          </select>
          {errors.role ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.role.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="career-phone" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Phone (Optional)
          </label>
          <input
            id="career-phone"
            type="tel"
            maxLength={VALIDATION_LIMITS.phone.max}
            placeholder={SITE_CONFIG.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
            className={inputClass}
          />
          {errors.phone ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="career-portfolio" className="text-sm font-medium text-slate-800 dark:text-slate-200">
          Portfolio, GitHub, or LinkedIn URL (Optional)
        </label>
        <input
          id="career-portfolio"
          type="url"
          maxLength={VALIDATION_LIMITS.portfolioUrl.max}
          placeholder="https://github.com/yourhandle"
          aria-invalid={Boolean(errors.portfolioUrl)}
          {...register('portfolioUrl')}
          className={inputClass}
        />
        {errors.portfolioUrl ? (
          <p className="text-xs text-rose-600 dark:text-rose-400">{errors.portfolioUrl.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="career-message" className="text-sm font-medium text-slate-800 dark:text-slate-200">
          About Your Work *
        </label>
        <textarea
          id="career-message"
          rows={5}
          maxLength={VALIDATION_LIMITS.message.max}
          placeholder="Tell us about a project you are proud of, your preferred stack or craft, and when you could start..."
          aria-invalid={Boolean(errors.message)}
          {...register('message')}
          className={`${inputClass} resize-y`}
        />
        {errors.message ? (
          <p className="text-xs text-rose-600 dark:text-rose-400">{errors.message.message}</p>
        ) : null}
      </div>

      {error ? (
        <p className="text-sm text-rose-600 dark:text-rose-400">
          {typeof error === 'object' && error !== null && 'error' in error && typeof error.error === 'string'
            ? error.error
            : 'Unable to submit right now. Please try again or email us directly.'}
        </p>
      ) : null}

      <div className="pt-1">
        <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto">
          <span>{isLoading ? 'Sending Application...' : 'Submit Application'}</span>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
