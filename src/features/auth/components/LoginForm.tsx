import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { loginSchema } from '../schemas/auth.schemas';

type LoginValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSubmit: (values: LoginValues) => Promise<void>;
  serverError?: string;
  isSubmitting?: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  serverError,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'kasun.perera@example.lk', password: 'demo-password-123' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      {serverError && (
        <div className="p-3 rounded-lg bg-error-bg text-on-error-bg text-xs font-medium" role="alert">
          {serverError}
        </div>
      )}

      <FormField id="login-email" label="Email address" error={errors.email?.message}>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </FormField>

      <FormField id="login-password" label="Password" error={errors.password?.message}>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
      </FormField>

      <Button type="submit" loading={isSubmitting} className="w-full mt-1">
        Sign In
      </Button>
    </form>
  );
};
