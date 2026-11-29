'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Notice } from '@/components/common/Notice';
import { Button } from '@/components/ui/Button';
import { Checkbox, RadioGroup } from '@/components/ui/Choice';
import { DatePicker } from '@/components/ui/DatePicker';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import {
  ENQUIRY_LIMITS,
  enquiryService,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
} from '@/services/enquiry/enquiry.service';
import type { EnquiryAudience, EnquiryTopic } from '@/types/content.types';
import styles from './EnquiryForm.module.css';

export interface EnquiryFormProps {
  topics: EnquiryTopic[];
  copy: { title: string; demoNotice: string; successTitle: string; successBody: string };
  defaultAudience?: EnquiryAudience;
  defaultTopic?: string;
}

const empty = (audience: EnquiryAudience, topic: string): EnquiryInput => ({
  audience,
  name: '',
  email: '',
  phone: '',
  organisation: '',
  topic,
  preferredDate: '',
  message: '',
  consent: false,
});

export function EnquiryForm({ topics, copy, defaultAudience = 'individual', defaultTopic = '' }: EnquiryFormProps) {
  const [values, setValues] = useState(() => empty(defaultAudience, defaultTopic));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const form = useRef<HTMLFormElement>(null);

  const set = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setStatus('sending');
    try {
      await enquiryService.submit(values);
      setValues(empty(values.audience, ''));
      setStatus('done');
    } catch {
      setStatus('failed');
    }
  };

  const errorCount = Object.values(errors).filter(Boolean).length;
  const organisation = values.audience === 'organisation';
  const subject = <Select label="Subject" required name="topic" options={topics} value={values.topic} error={errors.topic} onValueChange={(topic) => set('topic', topic)} />;
  const preferredDate = <DatePicker label="Preferred date" name="preferredDate" value={values.preferredDate ?? ''} onValueChange={(date) => set('preferredDate', date)} />;

  return (
    <div className={styles.root} data-panel>
      <h2 className={styles.title}>{copy.title}</h2>
      <Notice title="Demonstration only">
        <p>{copy.demoNotice}</p>
      </Notice>

      {status === 'done' ? (
        <div className={styles.result} role="status">
          <h3 className={styles.resultTitle}>{copy.successTitle}</h3>
          <p>{copy.successBody}</p>
          <Button variant="outline" onClick={() => setStatus('idle')}>
            Start again
          </Button>
        </div>
      ) : (
        <form ref={form} className={styles.form} onSubmit={onSubmit} noValidate>
          <p className="sr-only" role="alert">
            {errorCount > 0 ? `${errorCount} ${errorCount === 1 ? 'field needs' : 'fields need'} attention.` : ''}
          </p>
          <RadioGroup<EnquiryAudience>
            legend="I am enquiring as"
            name="audience"
            value={values.audience}
            onValueChange={(audience) => set('audience', audience)}
            options={[
              { value: 'individual', label: 'An individual' },
              { value: 'organisation', label: 'An organisation' },
            ]}
          />
          <div className={styles.pair}>
            <Input label="Full name" required name="name" autoComplete="name" maxLength={ENQUIRY_LIMITS.name} value={values.name} error={errors.name} onChange={(e) => set('name', e.target.value)} />
            <Input label="Email address" required type="email" name="email" autoComplete="email" maxLength={ENQUIRY_LIMITS.email} value={values.email} error={errors.email} onChange={(e) => set('email', e.target.value)} />
          </div>
          <div className={styles.pair}>
            <Input label="Phone number" type="tel" name="phone" autoComplete="tel" maxLength={ENQUIRY_LIMITS.phone} value={values.phone} error={errors.phone} onChange={(e) => set('phone', e.target.value)} />
            {organisation ? (
              <Input label="Organisation name" required name="organisation" autoComplete="organization" maxLength={ENQUIRY_LIMITS.organisation} value={values.organisation} error={errors.organisation} onChange={(e) => set('organisation', e.target.value)} />
            ) : (
              preferredDate
            )}
          </div>
          {organisation ? (
            <div className={styles.pair}>
              {subject}
              {preferredDate}
            </div>
          ) : (
            subject
          )}
          <Textarea label="Message" required name="message" hint="Please do not include health or other sensitive information." maxLength={ENQUIRY_LIMITS.message} value={values.message} error={errors.message} onChange={(e) => set('message', e.target.value)} />
          <Checkbox name="consent" checked={values.consent} error={errors.consent} onChange={(e) => set('consent', e.target.checked)}>
            I understand this is a demonstration and my enquiry will not be sent.
          </Checkbox>
          {status === 'failed' && (
            <p className={styles.error} role="alert">
              Error: something went wrong. Nothing was sent. Please try again.
            </p>
          )}
          <div className={styles.submit}>
            <Button type="submit" loading={status === 'sending'} block>
              Test the enquiry form
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
