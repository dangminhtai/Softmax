import React from 'react';
import { formatProbability, formatPercentage } from '../utils/formatUtils';

interface SoftmaxTabProps {
  zi: number[];
  probabilities: number[];
}

export const SoftmaxTab: React.FC<SoftmaxTabProps> = ({ zi, probabilities }) => {
  if (zi.length === 0) return null;

  const totalProb = probabilities.reduce((sum, p) => sum + p, 0);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Tab 2: Tính Softmax</h2>
        <p className="text-slate-500 text-sm">
          Tính toán phân phối xác suất từ Logits (zi).
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-sm text-slate-500">
              <th className="pb-3 font-medium px-2">Index</th>
              <th className="pb-3 font-medium px-2">Logit (zi)</th>
              <th className="pb-3 font-medium px-2">Xác suất (Softmax)</th>
              <th className="pb-3 font-medium px-2">Phần trăm</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {zi.map((logit, index) => (
              <tr key={index} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-2 font-mono text-slate-500">{index}</td>
                <td className="py-3 px-2 font-mono text-slate-700">{formatProbability(logit)}</td>
                <td className="py-3 px-2 font-mono text-indigo-600 font-medium">
                  {formatProbability(probabilities[index])}
                </td>
                <td className="py-3 px-2 font-mono text-emerald-600">
                  {formatPercentage(probabilities[index])}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-slate-200">
            <tr>
              <td colSpan={2} className="py-3 px-2 font-medium text-slate-700 text-right pr-4">Tổng cộng:</td>
              <td className="py-3 px-2 font-mono text-indigo-600 font-bold">
                {formatProbability(totalProb)}
              </td>
              <td className="py-3 px-2 font-mono text-emerald-600 font-bold">
                {formatPercentage(totalProb)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
