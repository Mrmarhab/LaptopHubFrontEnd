import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { AuthUser } from '@/features/auth';
import { Button } from '@/shared/ui/Button';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { profileSchema } from '../schemas/account.schemas';

type ProfileValues = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  user: AuthUser;
  onSubmit: (values: ProfileValues) => Promise<void>;
  isSubmitting?: boolean;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ user, onSubmit, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-lg" noValidate>
      <FormField id="prof-name" label="Full name" error={errors.name?.message}>
        <Input id="prof-name" error={errors.name?.message} {...register('name')} />
      </FormField>

      <FormField id="prof-email" label="Email address" error={errors.email?.message}>
        <Input id="prof-email" type="email" error={errors.email?.message} {...register('email')} />
      </FormField>

      <FormField
        id="prof-phone"
        label="Verified Sri Lankan mobile"
        error={errors.phone?.message}
      >
        <Input id="prof-phone" type="tel" error={errors.phone?.message} {...register('phone')} />
      </FormField>

      <div className="flex items-center gap-2 text-xs font-medium text-on-success-bg">
        <CheckCircle2 className="w-4 h-4 text-success" />
        {user.phoneVerified ? 'Mobile number verified for COD checkout' : 'Pending phone OTP verification'}
      </div>

      <div className="pt-2">
        <Button type="submit" loading={isSubmitting}>
          Save Profile Changes
        </Button>
      </div>
    </form>
  );
};
