'use client';

import { useState, useRef } from 'react';
import { UploadCloud, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageUploaderProps {
  onImageUpload: (base64Image: string) => void;
  isLoading: boolean;
}

export default function ImageUploader({ onImageUpload, isLoading }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setPreview(base64);
        onImageUpload(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const clearImage = () => {
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    /* 고정 높이 래퍼 — 업로드 전후 크기 동일 */
    <div className="w-full" style={{ height: '520px' }}>
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`relative flex flex-col items-center justify-center w-full h-full border transition-colors duration-200 cursor-pointer ${
              isLoading ? 'opacity-40 pointer-events-none' : ''
            } ${dragActive ? 'bg-gray-50' : 'bg-white'}`}
            style={{ borderColor: dragActive ? '#0a0a0a' : '#d0d0d0' }}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleChange}
              accept="image/*"
              disabled={isLoading}
            />
            <div className="flex flex-col items-center gap-5 pointer-events-none">
              <div className="w-14 h-14 border border-gray-300 flex items-center justify-center">
                <UploadCloud className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-black tracking-wide">코디 이미지 업로드</p>
                <p className="text-xs text-gray-400 mt-1 tracking-widest uppercase">Click or Drag & Drop</p>
              </div>
              <p className="text-xs text-gray-300 tracking-widest uppercase">PNG · JPG · GIF</p>
            </div>
          </motion.div>
        ) : (
          /* ── Depth card effect ── */
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full h-full flex flex-col"
            style={{ background: '#0a0a0a', padding: '32px 28px 24px' }}
          >
            {/* Layer 3 — furthest back */}
            <motion.div
              initial={{ opacity: 0, x: 14, y: 14 }}
              animate={{ opacity: 1, x: 10, y: 10 }}
              transition={{ delay: 0.05, duration: 0.5, ease: 'easeOut' }}
              className="absolute border border-white/10"
              style={{ inset: '32px 28px 24px', background: '#1c1c1c' }}
            />
            {/* Layer 2 — middle */}
            <motion.div
              initial={{ opacity: 0, x: 7, y: 7 }}
              animate={{ opacity: 1, x: 5, y: 5 }}
              transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
              className="absolute border border-white/20"
              style={{ inset: '32px 28px 24px', background: '#2a2a2a' }}
            />
            {/* Layer 1 — image card (front) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt="Preview"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isLoading ? 'opacity-30' : 'opacity-100'}`}
              />

              {/* Top bar */}
              <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 z-10" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)' }}>
                <span className="text-xs tracking-widest uppercase text-white/60">REFERENCE LOOK</span>
                <button
                  onClick={clearImage}
                  disabled={isLoading}
                  className="w-7 h-7 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="Remove image"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>

              {/* Loading overlay */}
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10" style={{ background: 'rgba(0,0,0,0.7)' }}>
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs tracking-widest uppercase text-white">AI 분석 중...</p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Bottom label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-between relative z-10"
              style={{ paddingTop: '12px' }}
            >
              <span className="text-xs tracking-widest uppercase text-white/30">STYLE CAPTURED</span>
              <span className="text-xs tracking-widest uppercase text-white/30">01 / 01</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
