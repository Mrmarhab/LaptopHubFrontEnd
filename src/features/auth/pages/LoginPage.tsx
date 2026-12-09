import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { getSafeRedirect } from '@/shared/utils/safeRedirect';
import { LoginForm } from '../components/LoginForm';
import { useLoginMutation } from '../hooks/auth.queries';

export const LoginPage: React.FC = () => {
  useDocumentTitle('Sign In');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const login = useLoginMutation();
  const [serverError, setServerError] = useState<string>();

  const nextUrl = getSafeRedirect(searchParams.get('next'), ROUTE_PATHS.home);

  const handleLogin = async (values: { email: string; password: string }) => {
    setServerError(undefined);
    try {
      await login.mutateAsync(values);
      toast.success('Signed in successfully.');
      navigate(nextUrl, { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Unable to sign in.');
    }
  };

  return (
    <Card className="p-6 sm:p-8 flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-navy">Sign in to LapTopHub</h1>
        <p className="text-sm text-muted mt-1">
          Access your cart, verified COD checkout, and Sri Lanka order tracking.
        </p>
      </div>

      <LoginForm
        onSubmit={handleLogin}
        serverError={serverError}
        isSubmitting={login.isPending}
      />

      <div className="flex items-center justify-between text-xs pt-2 border-t border-border-subtle">
        <Link to={ROUTE_PATHS.forgotPassword} className="text-primary font-medium hover:underline">
          Forgot password?
        </Link>
        <Link to={ROUTE_PATHS.register} className="text-primary font-medium hover:underline">
          Create an account
        </Link>
      </div>
    </Card>
  );
};
export default LoginPage;
