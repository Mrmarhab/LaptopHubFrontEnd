import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { RegisterForm } from '../components/RegisterForm';
import { useRegisterMutation } from '../hooks/auth.queries';

export const RegisterPage: React.FC = () => {
  useDocumentTitle('Create Account');
  const navigate = useNavigate();
  const registerMutation = useRegisterMutation();
  const [serverError, setServerError] = useState<string>();

  const handleRegister = async (values: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    setServerError(undefined);
    try {
      await registerMutation.mutateAsync(values);
      toast.success('Account created! Please verify your mobile number for COD checkout.');
      navigate(ROUTE_PATHS.verifyPhone, { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Unable to register.');
    }
  };

  return (
    <Card className="p-6 sm:p-8 flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-navy">Create an account</h1>
        <p className="text-sm text-muted mt-1">
          Register with your Sri Lankan mobile number to place Cash on Delivery orders.
        </p>
      </div>

      <RegisterForm
        onSubmit={handleRegister}
        serverError={serverError}
        isSubmitting={registerMutation.isPending}
      />

      <p className="text-xs text-muted text-center pt-2 border-t border-border-subtle">
        Already have an account?{' '}
        <Link to={ROUTE_PATHS.login} className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
};
export default RegisterPage;
