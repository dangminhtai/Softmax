import React, { useState } from 'react';
import { extractNumbers, calculateGradients } from '../utils/mathUtils';
import { formatProbability } from '../utils/formatUtils';
import { AlertCircle, Calculator } from 'lucide-react';

interface GradientTabProps {
  probabilities: number[];
  onCalculate: (dW: number[][], db: number[]) => void;
}

export const GradientTab: React.FC<GradientTabProps> = ({ probabilities, onCalculate }) => {
  const [yInput, setYInput] = useState('{{1, 0, 0}}');
  const [xInput, setXInput] = useState('4.0');
  const [result, setResult] = useState<{ dz: number[], dW: number[][], db: number[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (probabilities.length === 0) {
      setError('Vui lòng tính Softmax ở tab trước để có xác suất (y_hat).');
      return;
    }

    const yTrue = extractNumbers(yInput);
    const x = extractNumbers(xInput);

    if (yTrue.length !== probabilities.length) {
      setError(`Kích thước y (one-hot) phải bằng số lượng class (${probabilities.length}). Hiện tại là ${yTrue.length}.`);
      return;
    }

    if (x.length === 0) {
      setError('Vui lòng nhập giá trị xi hợp lệ.');
      return;
    }

    const grads = calculateGradients(probabilities, yTrue, x);
    setResult(grads);
    onCalculate(grads.dW, grads.db);
  };

  return (
    <div className="flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Tính Gradient (DL/dW, DL/db)</h2>
          <p className="text-slate-500 text-sm">
            Tính đạo hàm của hàm Loss theo trọng số W và bias b.
          </p>
        </div>
        
        <form onSubmit={handleCalculate} className="space-y-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Nhập y (one-hot vector)
            </label>
            <input
              type="text"
              value={yInput}
              onChange={(e) => setYInput(e.target.value)}
              placeholder="Ví dụ: {{1, 0, 0}}"
              className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono text-sm"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Nhập xi (feature vector hoặc scalar)
            </label>
            <input
              type="text"
              value={xInput}
              onChange={(e) => setXInput(e.target.value)}
              placeholder="Ví dụ: 4.0"
              className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            <Calculator className="w-5 h-5" />
            <span>Tính Gradient</span>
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
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Kết quả Gradient</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-slate-500 mb-2">DL/db (hoặc dz = y_hat - y)</h4>
              <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
                [ {result.db.map(v => formatProbability(v)).join(', ')} ]
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-slate-500 mb-2">DL/dW (dz * x^T)</h4>
              <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 overflow-x-auto">
                {result.dW.map((row, i) => (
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
