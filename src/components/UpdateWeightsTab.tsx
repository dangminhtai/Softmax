import React from 'react';
import { formatProbability } from '../utils/formatUtils';

interface UpdateWeightsTabProps {
  wNew: number[][];
  bNew: number[];
}

export const UpdateWeightsTab: React.FC<UpdateWeightsTabProps> = ({ wNew, bNew }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Tab 4: Cập nhật Trọng số</h2>
        <p className="text-slate-500 text-sm">
          Tính toán W_new và b_new bằng thuật toán Gradient Descent.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-2">b_new (b_old - LR * db)</h4>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
            [ {bNew.map(v => formatProbability(v)).join(', ')} ]
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-2">W_new (W_old - LR * dW)</h4>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
            {wNew.map((row, i) => (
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
