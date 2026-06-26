'use client';

import { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import BudgetInput from './components/BudgetInput';
import OutfitAnalysis from './components/OutfitAnalysis';
import ProductRecommendations from './components/ProductRecommendations';

export default function Home() {
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (base64: string) => {
    setBase64Image(base64);
    setAnalysisResult(null);
    setRecommendations(null);
    setError(null);
  };

  const handleBudgetSubmit = async (submittedBudget: number) => {
    if (!base64Image) {
      setError('이미지를 먼저 업로드해주세요.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const analyzeRes = await fetch('/api/analyze-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image, budget: submittedBudget }),
      });
      if (!analyzeRes.ok) throw new Error('이미지 분석에 실패했습니다.');

      const analyzedData = await analyzeRes.json();
      setAnalysisResult(analyzedData.items);

      const recommendRes = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: analyzedData.items }),
      });
      if (!recommendRes.ok) throw new Error('상품 추천에 실패했습니다.');

      const recommendData = await recommendRes.json();
      setRecommendations(recommendData.recommendations);
    } catch (err: any) {
      setError(err.message || '오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">

      {/* ── Header ─────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <ellipse cx="11" cy="11" rx="10" ry="6" stroke="#0a0a0a" strokeWidth="1.5"/>
              <circle cx="11" cy="11" r="3" fill="#0a0a0a"/>
            </svg>
            <span className="text-sm font-bold tracking-widest uppercase text-black">
              AI FINDER
            </span>
          </div>

          {/* Center nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['SHOP NOW', 'ABOUT', 'ARCHIVE', 'COMMUNITY'].map((item) => (
              <span key={item} className="text-xs tracking-widest cursor-pointer text-black hover:opacity-50 transition-opacity">
                {item}
              </span>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-6">
            {['LOGIN', 'MY PAGE'].map((item) => (
              <span key={item} className="text-xs tracking-widest cursor-pointer text-black hover:opacity-50 transition-opacity hidden md:block">
                {item}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-0">
        <div className="flex flex-col lg:flex-row gap-0 lg:gap-16 items-start">

          {/* Left — headline */}
          <div className="lg:w-1/2 pt-4 pb-8 lg:pb-16">
            <p className="text-xs tracking-widest uppercase text-gray-400 mb-6">
              AI-Powered Fashion Curation
            </p>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none tracking-tighter text-black mb-8">
              AI STYLE<br />FINDER.
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs mb-8">
              참고하고 싶은 패션 이미지를 업로드하고<br />
              예산을 입력하면, AI가 스타일을 분석하여<br />
              최적의 쇼핑 아이템을 추천해드립니다.
            </p>

            {base64Image && !analysisResult && (
              <BudgetInput onBudgetSubmit={handleBudgetSubmit} isLoading={isAnalyzing} />
            )}

            {error && (
              <div className="mt-4 p-4 border border-red-200 text-red-600 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Right — upload zone */}
          <div className="lg:w-1/2 w-full">
            <ImageUploader onImageUpload={handleImageUpload} isLoading={isAnalyzing} />
          </div>
        </div>
      </section>

      {/* ── Marquee divider ─────────────────────────── */}
      <div className="bg-black py-3 overflow-hidden mt-8">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(10).fill('AI STYLE ANALYSIS  //  FASHION CURATION  //  SMART SHOPPING  //').map((t, i) => (
            <span key={i} className="text-xs tracking-widest text-white/60 mx-6">{t}</span>
          ))}
        </div>
      </div>

      {/* ── Results ─────────────────────────────────── */}
      {analysisResult && <OutfitAnalysis items={analysisResult} />}
      {recommendations && <ProductRecommendations recommendations={recommendations} />}

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="bg-black mt-0 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-white/10">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 22 22" fill="none">
                <ellipse cx="11" cy="11" rx="10" ry="6" stroke="white" strokeWidth="1.5"/>
                <circle cx="11" cy="11" r="3" fill="white"/>
              </svg>
              <span className="text-base font-bold tracking-widest uppercase text-white">
                AI FINDER
              </span>
            </div>

            {/* Menu columns */}
            <div className="flex gap-16">
              <div>
                <p className="text-xs tracking-widest uppercase text-white/40 mb-4">MENU</p>
                {['SHOP NOW', 'ABOUT', 'ARCHIVE', 'COMMUNITY'].map((item) => (
                  <p key={item} className="text-xs tracking-widest text-white/70 mb-2 cursor-pointer hover:text-white transition-colors">{item}</p>
                ))}
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-white/40 mb-4">CONTACT</p>
                <p className="text-xs text-white/70">support@aifinder.kr</p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs tracking-widest text-white/30 uppercase">
            © AI FINDER. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}
