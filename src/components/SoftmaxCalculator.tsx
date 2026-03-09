import React, { useState } from 'react';
import { InputForm } from './InputForm';
import { ResultDisplay } from './ResultDisplay';
import { extractNumbers, calculateSoftmax } from '../utils/mathUtils';
import { AlertCircle } from 'lucide-react';

interface Props {
  logits: number[];
  probabilities: number[];
  onCalculate: (logits: number[], probs: number[]) => void;
}

export const SoftmaxCalculator: React.FC<Props> = ({ logits, probabilities, onCalculate }) => {
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (input: string) => {
    setError(null);
    const parsedNumbers = extractNumbers(input);
    
    if (parsedNumbers.length === 0) {
      setError('Không tìm thấy số nào trong chuỗi đầu vào. Vui lòng kiểm tra lại.');
      onCalculate([], []);
      return;
    }

    const calculatedProbs = calculateSoftmax(parsedNumbers);
    onCalculate(parsedNumbers, calculatedProbs);
  };

  return (
    <div className="flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Tính Toán Softmax</h2>
          <p className="text-slate-500 text-sm">
            Nhập các giá trị logit để tính toán phân phối xác suất.
          </p>
        </div>
        
        <InputForm onSubmit={handleCalculate} initialValue="{{3.426, -1.711, -1.711}}" />
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2 justify-center animate-in fade-in">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {logits.length > 0 && (
        <ResultDisplay logits={logits} probabilities={probabilities} />
      )}
    </div>
  );
};
