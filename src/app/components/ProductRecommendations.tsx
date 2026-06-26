'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  link: string;
  mallName: string;
}

interface Recommendation {
  itemType: string;
  color: string;
  style: string;
  budget: number;
  products: Product[];
}

interface ProductRecommendationsProps {
  recommendations: Recommendation[];
}

export default function ProductRecommendations({ recommendations }: ProductRecommendationsProps) {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <section className="bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-0 pb-16">
        {recommendations.map((rec, idx) => (
          <div key={idx} className="mb-16">
            {/* Category header — rotated label style */}
            <div className="flex items-stretch mb-0">
              {/* Rotated label */}
              <div className="hidden lg:flex items-center justify-center bg-black border border-white/10 mr-0" style={{ width: '48px', minHeight: '360px' }}>
                <span
                  className="text-xs tracking-widest uppercase text-white/40 font-bold"
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                >
                  NEW ARRIVALS
                </span>
              </div>

              {/* Products horizontal scroll */}
              <div className="flex-1">
                {/* Header bar */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 mb-0">
                  <h3 className="text-sm font-black tracking-tight text-white capitalize">
                    {rec.color} {rec.style} {rec.itemType}
                  </h3>
                  <span className="text-xs tracking-widest uppercase text-white/40">
                    BUDGET ₩{rec.budget.toLocaleString()}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex gap-0 overflow-x-auto">
                  {rec.products.map((product, pIdx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (idx * 0.1) + (pIdx * 0.07) }}
                      className="group flex-shrink-0 bg-white border-r border-gray-100 last:border-r-0 flex flex-col"
                      style={{ width: '240px' }}
                    >
                      {/* Product image */}
                      <div className="overflow-hidden bg-gray-50" style={{ height: '280px' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Info */}
                      <div className="p-4 flex flex-col flex-1 border-t border-gray-100">
                        <span className="text-xs tracking-widest uppercase text-gray-400 mb-2">
                          {product.mallName}
                        </span>
                        <p className="text-xs text-black line-clamp-2 mb-4 flex-1 leading-relaxed">
                          {product.title}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-black">
                            ₩{product.price.toLocaleString()}
                          </span>
                          <a
                            href={product.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs tracking-widest uppercase text-black border-b border-black hover:opacity-50 transition-opacity flex items-center gap-1"
                          >
                            VIEW <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
