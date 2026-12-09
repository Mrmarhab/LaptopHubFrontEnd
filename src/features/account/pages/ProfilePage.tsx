import React from 'react';
import { toast } from 'sonner';
import { useSessionQuery } from '@/features/auth';
import { PageHeading } from '@/shared/components/PageHeading';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { ProfileForm } from '../components/ProfileForm';
import { useUpdateProfileMutation } from '../hooks/account.queries';

export const ProfilePage: React.FC = () => {
  useDocumentTitle('Profile & Security');
  const { data: user } = useSessionQuery();
  const updateProfile = useUpdateProfileMutation();

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      <PageHeading
        title="Profile & Contact"
        subtitle="Manage your verified contact details used for COD order confirmation."
      />
      <Card className="p-6">
        <ProfileForm
          user={user}
          isSubmitting={updateProfile.isPending}
          onSubmit={async (values) => {
            await updateProfile.mutateAsync(values);
            toast.success('Profile updated.');
          }}
        />
      </Card>
    </div>
  );
};
export default ProfilePage;
