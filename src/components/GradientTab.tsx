import React from 'react';
import { formatProbability } from '../utils/formatUtils';

interface GradientTabProps {
  dz: number[];
  dW: number[][];
  db: number[];
}

export const GradientTab: React.FC<GradientTabProps> = ({ dz, dW, db }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Tab 3: Tính Gradient</h2>
        <p className="text-slate-500 text-sm">
          Đạo hàm của hàm Loss theo trọng số W và bias b.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-2">DL/db (hoặc dz = y_hat - y)</h4>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
            [ {db.map(v => formatProbability(v)).join(', ')} ]
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-2">DL/dW (dz * x^T)</h4>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
            {dW.map((row, i) => (
              <div key={i} className="whitespace-nowrap">
                [ {row.map(v => formatProbability(v)).join(', ')} ]
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
