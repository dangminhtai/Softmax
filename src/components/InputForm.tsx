import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

interface InputFormProps {
  onSubmit: (input: string) => void;
  initialValue?: string;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, initialValue = '' }) => {
  const [inputValue, setInputValue] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputValue);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
      <div className="flex flex-col space-y-2">
        <label htmlFor="logits-input" className="text-sm font-medium text-slate-700">
          Nhập ma trận Logits (hỗ trợ định dạng LaTeX, mảng, v.v.)
        </label>
        <textarea
          id="logits-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ví dụ: {{3.426, -1.711, -1.711}}"
          className="p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none h-24 font-mono text-sm"
        />
      </div>
      <button
        type="submit"
        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
      >
        <Calculator className="w-5 h-5" />
        <span>Tính Softmax</span>
      </button>
    </form>
  );
};
