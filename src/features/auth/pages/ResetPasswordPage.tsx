import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { ResetPasswordForm } from '../components/ForgotPasswordForm';

export const ResetPasswordPage: React.FC = () => {
  useDocumentTitle('Set New Password');
  const navigate = useNavigate();

  return (
    <Card className="p-6 sm:p-8 flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-navy">Set a new password</h1>
        <p className="text-sm text-muted mt-1">Choose a strong password of at least 12 characters.</p>
      </div>

      <ResetPasswordForm
        onSubmit={() => {
          toast.success('Password updated. You may now sign in.');
          navigate(ROUTE_PATHS.login);
        }}
      />
    </Card>
  );
};
export default ResetPasswordPage;
