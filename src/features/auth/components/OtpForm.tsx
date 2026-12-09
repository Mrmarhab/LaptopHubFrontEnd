import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { verifyOtpSchema } from '../schemas/auth.schemas';

type OtpValues = z.infer<typeof verifyOtpSchema>;

interface OtpFormProps {
  onSubmit: (values: OtpValues) => Promise<void>;
  serverError?: string;
  isSubmitting?: boolean;
}

export const OtpForm: React.FC<OtpFormProps> = ({
  onSubmit,
  serverError,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: { otp: '123456' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      {serverError && (
        <div className="p-3 rounded-lg bg-error-bg text-on-error-bg text-xs font-medium" role="alert">
          {serverError}
        </div>
      )}

      <FormField
        id="otp-code"
        label="6-digit SMS verification code"
        hint="Enter the 6-digit OTP sent to your Sri Lankan mobile number (demo: 123456)"
        error={errors.otp?.message}
      >
        <Input
          id="otp-code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          className="font-mono tracking-[0.3em] text-center text-lg"
          error={errors.otp?.message}
          {...register('otp')}
        />
      </FormField>

      <Button type="submit" loading={isSubmitting} className="w-full">
        Verify Mobile Number
      </Button>
    </form>
  );
};
