import React, { useState } from 'react';
import { extractNumbers, calculateUpdateWeights } from '../utils/mathUtils';
import { formatProbability } from '../utils/formatUtils';
import { AlertCircle, Calculator } from 'lucide-react';

interface UpdateWeightsTabProps {
  dW: number[][];
  db: number[];
}

export const UpdateWeightsTab: React.FC<UpdateWeightsTabProps> = ({ dW, db }) => {
  const [wOldInput, setWOldInput] = useState('{{0.715, -0.357, -0.357}}');
  const [bOldInput, setBOldInput] = useState('{{0.566, -0.283, -0.283}}');
  const [lrInput, setLrInput] = useState('0.2');
  const [result, setResult] = useState<{ wNew: number[][], bNew: number[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (dW.length === 0 || db.length === 0) {
      setError('Vui lòng tính Gradient ở tab trước để có dW và db.');
      return;
    }

    const wOldFlat = extractNumbers(wOldInput);
    const bOld = extractNumbers(bOldInput);
    const lr = parseFloat(lrInput);

    if (isNaN(lr)) {
      setError('Learning Rate (LR) không hợp lệ.');
      return;
    }

    if (bOld.length !== db.length) {
      setError(`Kích thước b_old (${bOld.length}) phải bằng kích thước db (${db.length}).`);
      return;
    }

    // Convert flat W array to matrix based on dW shape
    // Assuming W_old is provided as a flat array or simple matrix that matches dW dimensions
    const numClasses = dW.length;
    const numFeatures = dW[0]?.length || 0;
    
    if (wOldFlat.length !== numClasses * numFeatures) {
      setError(`Kích thước W_old (${wOldFlat.length}) không khớp với dW (${numClasses}x${numFeatures} = ${numClasses * numFeatures}).`);
      return;
    }

    const wOldMatrix: number[][] = [];
    for (let i = 0; i < numClasses; i++) {
      wOldMatrix.push(wOldFlat.slice(i * numFeatures, (i + 1) * numFeatures));
    }

    const updated = calculateUpdateWeights(wOldMatrix, bOld, dW, db, lr);
    setResult(updated);
  };

  return (
    <div className="flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Cập nhật Trọng số (W, b)</h2>
          <p className="text-slate-500 text-sm">
            Tính toán W_new và b_new bằng thuật toán Gradient Descent.
          </p>
        </div>
        
        <form onSubmit={handleCalculate} className="space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Nhập W_old (Ma trận hoặc Mảng)
            </label>
            <input
              type="text"
              value={wOldInput}
              onChange={(e) => setWOldInput(e.target.value)}
              placeholder="Ví dụ: {{0.715, -0.357, -0.357}}"
              className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono text-sm"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Nhập b_old (Vector)
            </label>
            <input
              type="text"
              value={bOldInput}
              onChange={(e) => setBOldInput(e.target.value)}
              placeholder="Ví dụ: {{0.566, -0.283, -0.283}}"
              className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono text-sm"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Nhập Learning Rate (LR)
            </label>
            <input
              type="text"
              value={lrInput}
              onChange={(e) => setLrInput(e.target.value)}
              placeholder="Ví dụ: 0.2"
              className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            <Calculator className="w-5 h-5" />
            <span>Cập nhật Trọng số</span>
          </button>
        </form>
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2 justify-center animate-in fade-in">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {result && (
        <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Kết quả Cập nhật</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-slate-500 mb-2">b_new (b_old - LR * db)</h4>
              <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
                [ {result.bNew.map(v => formatProbability(v)).join(', ')} ]
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-500 mb-2">W_new (W_old - LR * dW)</h4>
              <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
                {result.wNew.map((row, i) => (
                  <div key={i} className="whitespace-nowrap">
                    [ {row.map(v => formatProbability(v)).join(', ')} ]
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
