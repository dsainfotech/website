import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSubmitQuoteMutation } from '../../services/contactApi';
import { SERVICES_DATA, SITE_CONFIG } from '../../data';
import { VALIDATION_LIMITS } from '../../config/validation';
import { Button } from '../ui/Button';

const quoteSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.fullName.min, 'Full name is required')
    .max(VALIDATION_LIMITS.fullName.max, `Full name must be ${VALIDATION_LIMITS.fullName.max} characters or fewer`),
  email: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.email.min, 'Enter a valid email address')
    .max(VALIDATION_LIMITS.email.max, `Email must be ${VALIDATION_LIMITS.email.max} characters or fewer`)
    .regex(VALIDATION_LIMITS.email.pattern, 'Enter a valid email address'),
  phone: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.phone.minRequired, 'Enter a valid phone number')
    .max(VALIDATION_LIMITS.phone.max, `Phone must be ${VALIDATION_LIMITS.phone.max} characters or fewer`),
  companyName: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.companyName.min, 'Company or project name is required')
    .max(VALIDATION_LIMITS.companyName.max, `Company name must be ${VALIDATION_LIMITS.companyName.max} characters or fewer`),
  serviceRequired: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.serviceRequired.min, 'Select a primary service')
    .max(VALIDATION_LIMITS.serviceRequired.max, 'Selected service is too long'),
  budgetRange: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.budgetRange.min, 'Select an estimated budget range')
    .max(VALIDATION_LIMITS.budgetRange.max, 'Selected budget range is too long'),
  timeline: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.timeline.min, 'Select your target timeline')
    .max(VALIDATION_LIMITS.timeline.max, 'Selected timeline is too long'),
  preferredContact: z.enum(['Email', 'Phone', 'Video Call']),
  description: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.message.minLong, 'Please share at least a brief project summary (20+ characters)')
    .max(VALIDATION_LIMITS.message.max, `Project summary must be ${VALIDATION_LIMITS.message.max} characters or fewer`),
});

type QuoteValues = z.infer<typeof quoteSchema>;

export function QuoteForm({ initialService }: { initialService?: string }) {
  const [submitQuote, { isLoading, isSuccess, data, error, reset: resetMutation }] =
    useSubmitQuoteMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      serviceRequired: initialService || '',
      preferredContact: 'Video Call',
    },
  });

  const onSubmit = async (values: QuoteValues) => {
    const res = await submitQuote(values);
    if ('data' in res) {
      reset({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        serviceRequired: '',
        budgetRange: '',
        timeline: '',
        preferredContact: 'Video Call',
        description: '',
      });
    }
  };

  if (isSuccess && data) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1020] p-6 sm:p-10">
        <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
            Project Inquiry Received
          </h3>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl">
          {data.message}
        </p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Our solutions team responds within one business day with a discovery call link and initial scope notes.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button type="button" variant="secondary" onClick={() => resetMutation()}>
            Submit Another Inquiry
          </Button>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Ref: {data.id}
          </span>
        </div>
      </div>
    );
  }

  const fieldClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base sm:text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#4169FF] focus:outline-none focus:ring-2 focus:ring-[#4169FF]/20 dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100 dark:placeholder:text-slate-500';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-fullName" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Full Name *
          </label>
          <input
            id="quote-fullName"
            type="text"
            maxLength={VALIDATION_LIMITS.fullName.max}
            placeholder="Jordan Lee"
            aria-invalid={Boolean(errors.fullName)}
            {...register('fullName')}
            className={fieldClass}
          />
          {errors.fullName ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.fullName.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-email" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Email Address *
          </label>
          <input
            id="quote-email"
            type="email"
            maxLength={VALIDATION_LIMITS.email.max}
            placeholder="jordan@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className={fieldClass}
          />
          {errors.email ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-phone" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Phone Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            maxLength={VALIDATION_LIMITS.phone.max}
            placeholder={SITE_CONFIG.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
            className={fieldClass}
          />
          {errors.phone ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.phone.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-company" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Company Name *
          </label>
          <input
            id="quote-company"
            type="text"
            maxLength={VALIDATION_LIMITS.companyName.max}
            placeholder="Company or Organization"
            aria-invalid={Boolean(errors.companyName)}
            {...register('companyName')}
            className={fieldClass}
          />
          {errors.companyName ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.companyName.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-service" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Service Required *
          </label>
          <select
            id="quote-service"
            aria-invalid={Boolean(errors.serviceRequired)}
            {...register('serviceRequired')}
            className={fieldClass}
          >
            <option value="">Select a service</option>
            {SERVICES_DATA.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.serviceRequired ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.serviceRequired.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-budget" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Project Budget *
          </label>
          <select
            id="quote-budget"
            aria-invalid={Boolean(errors.budgetRange)}
            {...register('budgetRange')}
            className={fieldClass}
          >
            <option value="">Select budget</option>
            {SITE_CONFIG.forms.budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budgetRange ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.budgetRange.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-timeline" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Project Timeline *
          </label>
          <select
            id="quote-timeline"
            aria-invalid={Boolean(errors.timeline)}
            {...register('timeline')}
            className={fieldClass}
          >
            <option value="">Select timeline</option>
            {SITE_CONFIG.forms.timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.timeline ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.timeline.message}</p>
          ) : null}
        </div>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="text-sm font-medium text-slate-800 dark:text-slate-200">
          Preferred Contact Method *
        </legend>
        <div className="flex flex-wrap gap-3">
          {SITE_CONFIG.forms.preferredContactMethods.map((method) => (
            <label
              key={method}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#080D1A] px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 cursor-pointer hover:border-[#4169FF] transition-colors"
            >
              <input
                type="radio"
                value={method}
                {...register('preferredContact')}
                className="accent-[#4169FF]"
              />
              <span>{method}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="quote-description" className="text-sm font-medium text-slate-800 dark:text-slate-200">
          Project Description *
        </label>
        <textarea
          id="quote-description"
          rows={5}
          maxLength={VALIDATION_LIMITS.message.max}
          placeholder="Describe what you are building, key features, existing systems to integrate, and the business outcome you want to achieve..."
          aria-invalid={Boolean(errors.description)}
          {...register('description')}
          className={`${fieldClass} resize-y`}
        />
        {errors.description ? (
          <p className="text-xs text-rose-600 dark:text-rose-400">{errors.description.message}</p>
        ) : null}
      </div>

      {error ? (
        <p className="text-sm text-rose-600 dark:text-rose-400">
          {typeof error === 'object' && error !== null && 'error' in error && typeof error.error === 'string'
            ? error.error
            : 'Submission could not be completed. Please review your fields and try again.'}
        </p>
      ) : null}

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto">
          <span>{isLoading ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
