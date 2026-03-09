/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SoftmaxCalculator } from './components/SoftmaxCalculator';
import { GradientTab } from './components/GradientTab';
import { UpdateWeightsTab } from './components/UpdateWeightsTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<'softmax' | 'gradient' | 'update'>('softmax');
  const [logits, setLogits] = useState<number[]>([]);
  const [probabilities, setProbabilities] = useState<number[]>([]);
  const [dW, setDW] = useState<number[][]>([]);
  const [db, setDb] = useState<number[]>([]);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Softmax & Gradient Tool
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Công cụ hỗ trợ tính toán hàm Softmax, Gradient và Cập nhật Trọng số.
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex flex-wrap justify-center gap-1">
            <button
              onClick={() => setActiveTab('softmax')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'softmax'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              1. Tính Softmax
            </button>
            <button
              onClick={() => setActiveTab('gradient')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'gradient'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              2. Tính Gradient
            </button>
            <button
              onClick={() => setActiveTab('update')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'update'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              3. Cập nhật Trọng số
            </button>
          </div>
        </div>

        <main>
          {activeTab === 'softmax' && (
            <SoftmaxCalculator 
              logits={logits} 
              probabilities={probabilities} 
              onCalculate={(l, p) => { setLogits(l); setProbabilities(p); }} 
            />
          )}
          {activeTab === 'gradient' && (
            <GradientTab 
              probabilities={probabilities} 
              onCalculate={(w, b) => { setDW(w); setDb(b); }} 
            />
          )}
          {activeTab === 'update' && (
            <UpdateWeightsTab dW={dW} db={db} />
          )}
        </main>
        
        <footer className="mt-16 text-center text-sm text-slate-400">
          <p>Được thiết kế theo chuẩn Clean Code & Kiến trúc SPA.</p>
        </footer>
      </div>
    </div>
  );
}
