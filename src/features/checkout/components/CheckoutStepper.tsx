import React from 'react';
import { Check } from 'lucide-react';

const STEPS = ['1. Verified Phone', '2. Delivery Address', '3. COD Review & Confirm'];

export const CheckoutStepper: React.FC<{ activeStep?: number }> = ({ activeStep = 2 }) => {
  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-4 mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {STEPS.map((label, idx) => {
          const stepNum = idx + 1;
          const completed = stepNum < activeStep;
          const active = stepNum === activeStep;
          return (
            <div
              key={label}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold ${
                completed
                  ? 'bg-success-bg text-on-success-bg'
                  : active
                  ? 'bg-primary-tint text-on-primary-tint'
                  : 'bg-surface-subtle text-muted'
              }`}
            >
              {completed && <Check className="w-4 h-4 shrink-0" />}
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
