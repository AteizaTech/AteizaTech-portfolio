'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactSchema, type ContactFormValues } from '@/lib/validation';
import { cn } from '@/lib/utils';

interface ApiResponse {
  ok: boolean;
  delivered?: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

export function ContactForm() {
  const [serverStatus, setServerStatus] = useState<{
    type: 'success' | 'info' | 'error';
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerStatus(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        setServerStatus({
          type: 'error',
          message: data.message || 'Unable to process your inquiry. Please verify your entries and try again.',
        });
        return;
      }

      setServerStatus({
        type: data.delivered ? 'success' : 'info',
        message: data.message,
      });
      reset();
    } catch {
      setServerStatus({
        type: 'error',
        message: 'Network error while submitting the form. Please try again shortly.',
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-[#192822] dark:bg-[#101A16]"
    >
      {/* Honeypot field for spam protection (hidden from human users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]"
          >
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
            className={cn(
              'mt-1.5 w-full rounded-lg border bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-[#050807] dark:text-[#F0F5F2] dark:placeholder:text-[#6E7C75]',
              errors.fullName
                ? 'border-red-500 dark:border-red-400'
                : 'border-neutral-300 dark:border-[#192822]'
            )}
          />
          {errors.fullName ? (
            <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
            className={cn(
              'mt-1.5 w-full rounded-lg border bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-[#050807] dark:text-[#F0F5F2] dark:placeholder:text-[#6E7C75]',
              errors.email
                ? 'border-red-500 dark:border-red-400'
                : 'border-neutral-300 dark:border-[#192822]'
            )}
          />
          {errors.email ? (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]"
        >
          Subject
        </label>
        <input
          id="subject"
          type="text"
          placeholder="Collaboration, internship, or technical question"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          {...register('subject')}
          className={cn(
            'mt-1.5 w-full rounded-lg border bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-[#050807] dark:text-[#F0F5F2] dark:placeholder:text-[#6E7C75]',
            errors.subject
              ? 'border-red-500 dark:border-red-400'
              : 'border-neutral-300 dark:border-[#192822]'
          )}
        />
        {errors.subject ? (
          <p id="subject-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-neutral-900 dark:text-[#F0F5F2]"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Share a brief overview of what you would like to discuss..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
          className={cn(
            'mt-1.5 w-full resize-y rounded-lg border bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-[#050807] dark:text-[#F0F5F2] dark:placeholder:text-[#6E7C75]',
            errors.message
              ? 'border-red-500 dark:border-red-400'
              : 'border-neutral-300 dark:border-[#192822]'
          )}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {serverStatus ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            'flex items-start gap-2.5 rounded-lg border p-3.5 text-xs leading-relaxed',
            serverStatus.type === 'error'
              ? 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
              : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
          )}
        >
          {serverStatus.type === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{serverStatus.message}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:w-auto dark:bg-emerald-500 dark:text-[#050807] dark:hover:bg-emerald-400"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Validating & sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
