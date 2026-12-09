import React, { useEffect, useState } from 'react';
import { Button } from '@/shared/ui/Button';

export const ResendOtpButton: React.FC<{ onResend: () => void }> = ({ onResend }) => {
  const [secondsLeft, setSecondsLeft] = useState(30);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [secondsLeft]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={secondsLeft > 0}
      onClick={() => {
        onResend();
        setSecondsLeft(30);
      }}
    >
      {secondsLeft > 0 ? `Resend OTP in ${secondsLeft}s` : 'Resend OTP code'}
    </Button>
  );
};
