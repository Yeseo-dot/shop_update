'use client';

import { motion } from 'framer-motion';

interface AnalysisItem {
  type: string;
  color: string;
  style: string;
  estimatedPrice: number;
}

interface OutfitAnalysisProps {
  items: AnalysisItem[];
}

export default function OutfitAnalysis({ items }: OutfitAnalysisProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="bg-black mt-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs tracking-widest uppercase text-white/40 mb-2">AI Result</p>
            <h2 className="text-3xl font-black tracking-tighter text-white">ANALYSIS</h2>
          </div>
          <span className="text-xs tracking-widest uppercase text-white/30">{items.length} ITEMS FOUND</span>
        </div>

        {/* Items grid */}
        <div className="flex gap-0 overflow-x-auto pb-4">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="flex-shrink-0 bg-white border-r border-gray-100 last:border-r-0"
              style={{ width: '280px' }}
            >
              {/* Item number band */}
              <div className="bg-black px-5 py-3 border-b border-white/10">
                <span className="text-xs tracking-widest uppercase text-white/40">
                  ITEM {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-black tracking-tighter text-black capitalize mb-6">
                  {item.type}
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <span className="text-xs tracking-widest uppercase text-gray-400">COLOR</span>
                    <span className="text-xs font-semibold text-black capitalize">{item.color}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <span className="text-xs tracking-widest uppercase text-gray-400">STYLE</span>
                    <span className="text-xs font-semibold text-black capitalize">{item.style}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs tracking-widest uppercase text-gray-400">BUDGET</span>
                    <span className="text-sm font-black text-black">
                      ₩{item.estimatedPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
