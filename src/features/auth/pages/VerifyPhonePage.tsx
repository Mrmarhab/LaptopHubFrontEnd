import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ROUTE_PATHS } from '@/app/routePaths';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { Card } from '@/shared/ui/Card';
import { getSafeRedirect } from '@/shared/utils/safeRedirect';
import { OtpForm } from '../components/OtpForm';
import { ResendOtpButton } from '../components/ResendOtpButton';
import { useSessionQuery, useVerifyPhoneMutation } from '../hooks/auth.queries';

export const VerifyPhonePage: React.FC = () => {
  useDocumentTitle('Verify Mobile Number');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: user } = useSessionQuery();
  const verifyPhone = useVerifyPhoneMutation();
  const [serverError, setServerError] = useState<string>();

  const nextUrl = getSafeRedirect(searchParams.get('next'), ROUTE_PATHS.checkout);

  const handleVerify = async ({ otp }: { otp: string }) => {
    setServerError(undefined);
    try {
      await verifyPhone.mutateAsync(otp);
      toast.success('Mobile number verified for Cash on Delivery!');
      navigate(nextUrl, { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Verification failed.');
    }
  };

  return (
    <Card className="p-6 sm:p-8 flex flex-col gap-5">
      <div className="flex items-start gap-3">
        <span className="w-10 h-10 rounded-lg bg-primary-tint text-primary flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </span>
        <div>
          <h1 className="text-xl font-bold text-navy">Verify your mobile number</h1>
          <p className="text-xs text-muted mt-1">
            Required before placing COD orders. Code sent to{' '}
            <strong className="text-navy">{user?.phone || '+94 77 123 4567'}</strong>.
          </p>
        </div>
      </div>

      <OtpForm
        onSubmit={handleVerify}
        serverError={serverError}
        isSubmitting={verifyPhone.isPending}
      />

      <div className="flex justify-center pt-1">
        <ResendOtpButton onResend={() => toast.success('A new 6-digit OTP has been sent.')} />
      </div>
    </Card>
  );
};
export default VerifyPhonePage;
