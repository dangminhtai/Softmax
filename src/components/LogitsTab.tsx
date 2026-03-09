import React from 'react';
import { formatProbability } from '../utils/formatUtils';

interface LogitsTabProps {
  wOld: number[][];
  bOld: number[];
  xi: number[];
  zi: number[];
}

export const LogitsTab: React.FC<LogitsTabProps> = ({ wOld, bOld, xi, zi }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Tab 1: Tính zi (Logits)</h2>
        <p className="text-slate-500 text-sm">
          Công thức: zi = dot(W, xi) + b
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-50 p-4 rounded-xl">
          <h4 className="text-sm font-medium text-slate-500 mb-3">Chi tiết tính toán:</h4>
          <div className="space-y-3 font-mono text-sm text-slate-700">
            {zi.map((z, i) => {
              const wRow = wOld[i];
              const dotStr = wRow.map((w, j) => `(${w} * ${xi[j]})`).join(' + ');
              return (
                <div key={i} className="flex flex-col border-b border-slate-200 pb-2 last:border-0 last:pb-0">
                  <span className="text-slate-500">z_{i} = {dotStr} + ({bOld[i]})</span>
                  <span className="font-semibold text-indigo-600 mt-1">= {formatProbability(z)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-2">Kết quả zi (Logits vector):</h4>
          <div className="bg-indigo-50 p-4 rounded-xl font-mono text-indigo-700 font-semibold overflow-x-auto">
            [ {zi.map(z => formatProbability(z)).join(', ')} ]
          </div>
        </div>
      </div>
    </div>
  );
};
