/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DataInputTab } from './components/DataInputTab';
import { LogitsTab } from './components/LogitsTab';
import { SoftmaxTab } from './components/SoftmaxTab';
import { GradientTab } from './components/GradientTab';
import { UpdateWeightsTab } from './components/UpdateWeightsTab';
import { calculateZ, calculateSoftmax, calculateGradients, calculateUpdateWeights } from './utils/mathUtils';
import { format1DArray, format2DArray } from './utils/formatUtils';

export default function App() {
  const [activeTab, setActiveTab] = useState<number>(0);
  
  // Raw Input State
  const [wInput, setWInput] = useState('{{0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 0}}');
  const [bInput, setBInput] = useState('{{0, 0, 0}}');
  const [xInput, setXInput] = useState('{{0, 0, 0, 0}}');
  const [yInput, setYInput] = useState('{{1, 0, 0}}');
  const [lrInput, setLrInput] = useState('0.1');

  // Parsed State
  const [wOld, setWOld] = useState<number[][]>([]);
  const [bOld, setBOld] = useState<number[]>([]);
  const [xi, setXi] = useState<number[]>([]);
  const [yi, setYi] = useState<number[]>([]);
  const [lr, setLr] = useState<number>(0);
  
  const [zi, setZi] = useState<number[]>([]);
  const [probabilities, setProbabilities] = useState<number[]>([]);
  const [dz, setDz] = useState<number[]>([]);
  const [dW, setDW] = useState<number[][]>([]);
  const [db, setDb] = useState<number[]>([]);
  const [wNew, setWNew] = useState<number[][]>([]);
  const [bNew, setBNew] = useState<number[]>([]);

  const handleStart = (data: { wOld: number[][], bOld: number[], xi: number[], yi: number[], lr: number }) => {
    setWOld(data.wOld);
    setBOld(data.bOld);
    setXi(data.xi);
    setYi(data.yi);
    setLr(data.lr);

    const calculatedZi = calculateZ(data.wOld, data.xi, data.bOld);
    setZi(calculatedZi);

    const probs = calculateSoftmax(calculatedZi);
    setProbabilities(probs);

    const grads = calculateGradients(probs, data.yi, data.xi);
    setDz(grads.dz);
    setDW(grads.dW);
    setDb(grads.db);

    const updated = calculateUpdateWeights(data.wOld, data.bOld, grads.dW, grads.db, data.lr);
    setWNew(updated.wNew);
    setBNew(updated.bNew);

    setActiveTab(1);
  };

  const handleNextStep = () => {
    setWInput(format2DArray(wNew));
    setBInput(format1DArray(bNew));
    setActiveTab(0);
  };

  const tabs = [
    { id: 0, label: '0. Nhập liệu' },
    { id: 1, label: '1. Tính zi' },
    { id: 2, label: '2. Softmax' },
    { id: 3, label: '3. Gradient' },
    { id: 4, label: '4. Cập nhật' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Neural Network Step-by-Step
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Công cụ hỗ trợ tính toán Forward và Backward pass cho 1 layer Softmax.
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex flex-wrap justify-center gap-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                disabled={tab.id > 0 && zi.length === 0}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : tab.id > 0 && zi.length === 0
                    ? 'text-slate-400 cursor-not-allowed'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <main>
          {activeTab === 0 && (
            <DataInputTab 
              wInput={wInput} setWInput={setWInput}
              bInput={bInput} setBInput={setBInput}
              xInput={xInput} setXInput={setXInput}
              yInput={yInput} setYInput={setYInput}
              lrInput={lrInput} setLrInput={setLrInput}
              onStart={handleStart} 
            />
          )}
          {activeTab === 1 && zi.length > 0 && <LogitsTab wOld={wOld} bOld={bOld} xi={xi} zi={zi} />}
          {activeTab === 2 && probabilities.length > 0 && <SoftmaxTab zi={zi} probabilities={probabilities} />}
          {activeTab === 3 && dW.length > 0 && <GradientTab dz={dz} dW={dW} db={db} />}
          {activeTab === 4 && wNew.length > 0 && <UpdateWeightsTab wNew={wNew} bNew={bNew} onNextStep={handleNextStep} />}
        </main>
        
        <footer className="mt-16 text-center text-sm text-slate-400">
          <p>Được thiết kế theo chuẩn Clean Code & Kiến trúc SPA.</p>
        </footer>
      </div>
    </div>
  );
}
