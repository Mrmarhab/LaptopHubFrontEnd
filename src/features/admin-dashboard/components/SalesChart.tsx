import React from 'react';
import { Money } from '@/shared/components/Money';

export const SalesChart: React.FC<{ data: { day: string; amountLkr: number }[] }> = ({ data }) => {
  const max = Math.max(...data.map((d) => d.amountLkr), 1);

  return (
    <div className="bg-surface border border-border-subtle rounded-xl p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-base font-bold text-navy">Weekly COD Order Volume (LKR)</h2>
        <p className="text-xs text-muted mt-0.5">Last 7 days islandwide dispatch value</p>
      </div>

      <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-44 pt-4">
        {data.map((item) => {
          const pct = Math.round((item.amountLkr / max) * 100);
          return (
            <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end">
              <div className="w-full flex-1 flex items-end">
                <div
                  className="w-full bg-primary/85 hover:bg-primary rounded-t-md transition-colors"
                  style={{ height: `${Math.max(12, pct)}%` }}
                  title={`${item.day}: Rs. ${item.amountLkr.toLocaleString()}`}
                />
              </div>
              <span className="text-xs font-medium text-muted">{item.day}</span>
            </div>
          );
        })}
      </div>

      <div className="sr-only">
        {data.map((d) => (
          <span key={d.day}>
            {d.day}: <Money amount={d.amountLkr} />{' '}
          </span>
        ))}
      </div>
    </div>
  );
};
