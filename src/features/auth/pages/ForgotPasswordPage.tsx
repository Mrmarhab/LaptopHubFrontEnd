import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Alert } from '@/shared/ui/Alert';
import { Card } from '@/shared/ui/Card';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';

export const ForgotPasswordPage: React.FC = () => {
  useDocumentTitle('Forgot Password');
  const [sent, setSent] = useState(false);

  return (
    <Card className="p-6 sm:p-8 flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-navy">Reset password</h1>
        <p className="text-sm text-muted mt-1">
          If an account matches your email address, we will send password recovery steps.
        </p>
      </div>

      {sent ? (
        <Alert tone="success">
          If an account exists for that email, recovery instructions have been dispatched.
        </Alert>
      ) : (
        <ForgotPasswordForm onSubmit={() => setSent(true)} />
      )}

      <Link to={ROUTE_PATHS.login} className="text-xs text-primary font-medium hover:underline text-center">
        Return to Sign In
      </Link>
    </Card>
  );
};
export default ForgotPasswordPage;
