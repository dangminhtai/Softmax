/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SoftmaxCalculator } from './components/SoftmaxCalculator';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Softmax Regression Tool
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Công cụ hỗ trợ tính toán hàm Softmax từ ma trận đầu vào.
          </p>
        </header>

        <main>
          <SoftmaxCalculator />
        </main>
        
        <footer className="mt-16 text-center text-sm text-slate-400">
          <p>Được thiết kế theo chuẩn Clean Code & Kiến trúc SPA.</p>
        </footer>
      </div>
    </div>
  );
}
