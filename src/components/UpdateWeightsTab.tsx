import React from 'react';
import { format1DArray, format2DArray } from '../utils/formatUtils';
import { ArrowRight } from 'lucide-react';

interface UpdateWeightsTabProps {
  wNew: number[][];
  bNew: number[];
  onNextStep: () => void;
}

export const UpdateWeightsTab: React.FC<UpdateWeightsTabProps> = ({ wNew, bNew, onNextStep }) => {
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
            {format1DArray(bNew)}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-2">W_new (W_old - LR * dW)</h4>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
            {format2DArray(wNew)}
          </div>
        </div>

        <button 
          onClick={onNextStep}
          className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 mt-8 cursor-pointer"
        >
          <span>Bước tiếp theo</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
