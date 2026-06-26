'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface BudgetInputProps {
  onBudgetSubmit: (budget: number) => void;
  isLoading: boolean;
}

export default function BudgetInput({ onBudgetSubmit, isLoading }: BudgetInputProps) {
  const [budgetStr, setBudgetStr] = useState('');

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const val = parseInt(budgetStr.replace(/,/g, ''), 10);
    if (!isNaN(val) && val > 0) onBudgetSubmit(val);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const val = parseInt(budgetStr.replace(/,/g, ''), 10);
      if (!isNaN(val) && val > 0) onBudgetSubmit(val);
    }
  };

  const formatNumber = (num: string) => {
    const raw = num.replace(/[^0-9]/g, '');
    if (!raw) return '';
    return Number(raw).toLocaleString('en-US');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      <p className="text-xs tracking-widest uppercase text-gray-400 mb-3">BUDGET</p>
      <form onSubmit={handleSubmit} className="flex gap-0">
        <div className="relative flex-1">
          <input
            type="text"
            value={budgetStr}
            onChange={(e) => setBudgetStr(formatNumber(e.target.value))}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="예산 입력"
            className="w-full pl-4 pr-14 py-3 text-sm border border-r-0 border-black bg-white text-black placeholder-gray-300 outline-none focus:bg-gray-50 transition-colors"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 tracking-wide">
            원
          </span>
        </div>
        <button
          type="submit"
          disabled={isLoading || !budgetStr}
          className="px-6 py-3 bg-black text-white text-xs tracking-widest uppercase hover:bg-gray-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors border border-black"
        >
          {isLoading ? 'ANALYZING' : 'APPLY'}
        </button>
      </form>
      <p className="mt-2 text-xs text-gray-400">
        입력된 예산은 분석된 아이템 수에 맞게 균등 배분됩니다.
      </p>
    </motion.div>
  );
}
