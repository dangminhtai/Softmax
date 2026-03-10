import React, { useState } from 'react';
import { extractNumbers } from '../utils/mathUtils';
import { Play, AlertCircle } from 'lucide-react';

interface DataInputTabProps {
  wInput: string;
  setWInput: (val: string) => void;
  bInput: string;
  setBInput: (val: string) => void;
  xInput: string;
  setXInput: (val: string) => void;
  yInput: string;
  setYInput: (val: string) => void;
  lrInput: string;
  setLrInput: (val: string) => void;
  onStart: (data: { wOld: number[][], bOld: number[], xi: number[], yi: number[], lr: number }) => void;
}

export const DataInputTab: React.FC<DataInputTabProps> = ({ 
  wInput, setWInput,
  bInput, setBInput,
  xInput, setXInput,
  yInput, setYInput,
  lrInput, setLrInput,
  onStart 
}) => {
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const wFlat = extractNumbers(wInput);
    const bOld = extractNumbers(bInput);
    const xi = extractNumbers(xInput);
    const yi = extractNumbers(yInput);
    const lr = parseFloat(lrInput);

    if (isNaN(lr)) return setError('Learning Rate không hợp lệ.');
    if (bOld.length === 0) return setError('b_old không hợp lệ.');
    if (xi.length === 0) return setError('xi không hợp lệ.');
    if (yi.length === 0) return setError('yi không hợp lệ.');
    if (wFlat.length === 0) return setError('w_old không hợp lệ.');

    const numClasses = bOld.length;
    const numFeatures = xi.length;

    if (yi.length !== numClasses) {
      return setError(`Kích thước yi (${yi.length}) phải bằng số lượng class từ b_old (${numClasses}).`);
    }

    if (wFlat.length !== numClasses * numFeatures) {
      return setError(`Kích thước w_old (${wFlat.length}) không khớp với ma trận ${numClasses}x${numFeatures} (hiện tại w_old có ${wFlat.length} phần tử, cần ${numClasses * numFeatures} phần tử).`);
    }

    const wOld: number[][] = [];
    for (let i = 0; i < numClasses; i++) {
      wOld.push(wFlat.slice(i * numFeatures, (i + 1) * numFeatures));
    }

    onStart({ wOld, bOld, xi, yi, lr });
  };

  return (
    <div className="flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Tab 0: Nhập Dữ Liệu</h2>
          <p className="text-slate-500 text-sm">
            Cung cấp các thông số ban đầu để bắt đầu quá trình tính toán. Hỗ trợ đa biến (multi-variable).
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700">w_old (Ma trận C x F)</label>
              <input type="text" value={wInput} onChange={(e) => setWInput(e.target.value)} placeholder="Ví dụ: {{0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 0}}" className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700">b_old (Vector C class)</label>
              <input type="text" value={bInput} onChange={(e) => setBInput(e.target.value)} placeholder="Ví dụ: {{0, 0, 0}}" className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700">xi (Vector F feature)</label>
              <input type="text" value={xInput} onChange={(e) => setXInput(e.target.value)} placeholder="Ví dụ: {{0, 0, 0, 0}}" className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700">yi (One-hot vector)</label>
              <input type="text" value={yInput} onChange={(e) => setYInput(e.target.value)} placeholder="Ví dụ: {{1, 0, 0}}" className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm" />
            </div>
            <div className="flex flex-col space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-slate-700">Learning Rate (LR)</label>
              <input type="text" value={lrInput} onChange={(e) => setLrInput(e.target.value)} placeholder="Ví dụ: 0.1" className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm" />
            </div>
          </div>

          <button type="submit" className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 mt-6 cursor-pointer">
            <Play className="w-5 h-5" />
            <span>Bắt đầu tính toán</span>
          </button>
        </form>
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2 justify-center animate-in fade-in">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </div>
  );
};
