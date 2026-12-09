import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { registerSchema } from '../schemas/auth.schemas';

type RegisterValues = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  onSubmit: (values: RegisterValues) => Promise<void>;
  serverError?: string;
  isSubmitting?: boolean;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  serverError,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      {serverError && (
        <div className="p-3 rounded-lg bg-error-bg text-on-error-bg text-xs font-medium" role="alert">
          {serverError}
        </div>
      )}

      <FormField id="reg-name" label="Full name" error={errors.name?.message}>
        <Input
          id="reg-name"
          type="text"
          autoComplete="name"
          placeholder="Kasun Perera"
          error={errors.name?.message}
          {...register('name')}
        />
      </FormField>

      <FormField id="reg-email" label="Email address" error={errors.email?.message}>
        <Input
          id="reg-email"
          type="email"
          autoComplete="email"
          placeholder="name@example.lk"
          error={errors.email?.message}
          {...register('email')}
        />
      </FormField>

      <FormField
        id="reg-phone"
        label="Sri Lankan mobile number"
        hint="Used for COD order confirmation OTP (07XXXXXXXX or +947XXXXXXXX)"
        error={errors.phone?.message}
      >
        <Input
          id="reg-phone"
          type="tel"
          autoComplete="tel"
          placeholder="0771234567"
          error={errors.phone?.message}
          {...register('phone')}
        />
      </FormField>

      <FormField
        id="reg-password"
        label="Password"
        hint="Minimum 12 characters"
        error={errors.password?.message}
      >
        <Input
          id="reg-password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />
      </FormField>

      <FormField id="reg-confirm" label="Confirm password" error={errors.confirmPassword?.message}>
        <Input
          id="reg-confirm"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
      </FormField>

      <Button type="submit" loading={isSubmitting} className="w-full mt-1">
        Create Account
      </Button>
    </form>
  );
};
