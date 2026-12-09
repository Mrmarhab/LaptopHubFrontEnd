import React from 'react';
import type { Product } from '../types/catalogue.types';

export const ProductSpecifications: React.FC<{ product: Product }> = ({ product }) => {
  const rows: { label: string; value: string }[] = [
    { label: 'Processor', value: product.specs.processor },
    { label: 'Memory (RAM)', value: product.specs.ram },
    { label: 'Storage', value: product.specs.storage },
    { label: 'Graphics', value: product.specs.graphics },
    { label: 'Display', value: product.specs.display },
    { label: 'Operating System', value: product.specs.os },
    { label: 'Battery', value: product.specs.battery },
    { label: 'Connectivity', value: product.specs.connectivity },
    { label: 'Ports & Slots', value: product.specs.ports },
    { label: 'Weight', value: product.specs.weight },
    { label: 'Warranty', value: product.specs.warranty },
  ];

  return (
    <div className="bg-surface border border-border-subtle rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-border-subtle">
        <h2 className="text-lg font-bold text-navy">Full Technical Specifications</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={row.label}
                className={idx % 2 === 0 ? 'bg-surface' : 'bg-surface-subtle/50'}
              >
                <th
                  scope="row"
                  className="text-left px-6 py-3 font-medium text-muted w-48 sm:w-64 align-top"
                >
                  {row.label}
                </th>
                <td className="px-6 py-3 text-navy font-medium">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
