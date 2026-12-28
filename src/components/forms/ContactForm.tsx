import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';
import { useSubmitContactMutation } from '../../services/contactApi';
import { getFriendlyApiErrorMessage } from '../../lib/apiClient';
import { SITE_CONFIG } from '../../data';
import { VALIDATION_LIMITS } from '../../config/validation';
import { Button } from '../ui/Button';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.fullName.min, 'Please enter your full name')
    .max(VALIDATION_LIMITS.fullName.max, `Name must be ${VALIDATION_LIMITS.fullName.max} characters or fewer`),
  email: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.email.min, 'Please enter a valid work email')
    .max(VALIDATION_LIMITS.email.max, `Email must be ${VALIDATION_LIMITS.email.max} characters or fewer`)
    .regex(VALIDATION_LIMITS.email.pattern, 'Please enter a valid work email'),
  phone: z
    .string()
    .trim()
    .max(VALIDATION_LIMITS.phone.max, `Phone must be ${VALIDATION_LIMITS.phone.max} characters or fewer`)
    .optional(),
  subject: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.subject.min, 'Please include a short subject')
    .max(VALIDATION_LIMITS.subject.max, `Subject must be ${VALIDATION_LIMITS.subject.max} characters or fewer`),
  message: z
    .string()
    .trim()
    .min(VALIDATION_LIMITS.message.minContact, 'Tell us a bit more about your inquiry (15+ characters)')
    .max(VALIDATION_LIMITS.message.max, `Message must be ${VALIDATION_LIMITS.message.max} characters or fewer`),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') ?? '';
  const initialMessage = searchParams.get('message') ?? '';
  const [submitContact, { isLoading, isSuccess, data, error, reset: resetMutation }] =
    useSubmitContactMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: initialSubject,
      message: initialMessage,
    },
  });

  useEffect(() => {
    if (initialSubject) setValue('subject', initialSubject);
    if (initialMessage) setValue('message', initialMessage);
  }, [initialSubject, initialMessage, setValue]);

  const onSubmit = async (values: ContactValues) => {
    const res = await submitContact(values);
    if ('data' in res) {
      reset();
    }
  };

  if (isSuccess && data) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B1020] p-6 sm:p-8">
        <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Message Received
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
            Send Another Message
          </Button>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Ref: {data.id}
          </span>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base sm:text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#4F79FF] focus:outline-none focus:ring-2 focus:ring-[#4F79FF]/20 dark:border-white/15 dark:bg-[#080D1A] dark:text-slate-100 dark:placeholder:text-slate-500';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            maxLength={VALIDATION_LIMITS.fullName.max}
            placeholder="Alex Rivera"
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
            className={inputClass}
          />
          {errors.name ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            maxLength={VALIDATION_LIMITS.email.max}
            placeholder="alex@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
            className={inputClass}
          />
          {errors.email ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Phone (Optional)
          </label>
          <input
            id="contact-phone"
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

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-subject" className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            maxLength={VALIDATION_LIMITS.subject.max}
            placeholder="Custom SaaS platform inquiry"
            aria-invalid={Boolean(errors.subject)}
            {...register('subject')}
            className={inputClass}
          />
          {errors.subject ? (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.subject.message}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium text-slate-800 dark:text-slate-200">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          maxLength={VALIDATION_LIMITS.message.max}
          placeholder="Outline your goals, current challenges, or target launch window..."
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
          {getFriendlyApiErrorMessage(error, 'public')}
        </p>
      ) : null}

      <div className="pt-1">
        <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto">
          <span>{isLoading ? 'Sending Message...' : 'Send Message'}</span>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
