import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { forgotPasswordSchema, resetPasswordSchema } from '../schemas/auth.schemas';

type ForgotValues = z.infer<typeof forgotPasswordSchema>;
type ResetValues = z.infer<typeof resetPasswordSchema>;

export const ForgotPasswordForm: React.FC<{ onSubmit: (values: ForgotValues) => void }> = ({
  onSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotValues>({ resolver: zodResolver(forgotPasswordSchema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <FormField id="forgot-email" label="Account email" error={errors.email?.message}>
        <Input
          id="forgot-email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </FormField>
      <Button type="submit" className="w-full">
        Send Reset Instructions
      </Button>
    </form>
  );
};

export const ResetPasswordForm: React.FC<{ onSubmit: (values: ResetValues) => void }> = ({
  onSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetValues>({ resolver: zodResolver(resetPasswordSchema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <FormField
        id="reset-pass"
        label="New password"
        hint="Minimum 12 characters"
        error={errors.password?.message}
      >
        <Input
          id="reset-pass"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />
      </FormField>
      <FormField
        id="reset-confirm"
        label="Confirm new password"
        error={errors.confirmPassword?.message}
      >
        <Input
          id="reset-confirm"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
      </FormField>
      <Button type="submit" className="w-full">
        Update Password
      </Button>
    </form>
  );
};
