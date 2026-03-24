import React from 'react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div className="w-full max-w-5xl film-card p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
      <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-2xl border border-black/20 bg-black/5 overflow-hidden shrink-0">
        <img
          src="/profile.png"
          alt="Profile"
          className="h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-white/5" />
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_center,transparent_35%,black_75%)] blur-sm" />
        {/* 底部滑入遮罩 - GPU加速 */}
        <motion.div
          className="absolute inset-0 bg-white z-10"
          initial={{ scaleY: 1, transformOrigin: 'top' }}
          animate={{ scaleY: 0, transformOrigin: 'top' }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
        />
      </div>

      <div className="flex-1 text-center md:text-left">
        <p className="film-label mb-3">Personal Resume</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-black/90">
          凌欣悦
        </h1>
        <p className="mt-3 text-black/50 text-sm md:text-base">
          Frontend Engineer / Creative Developer
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
          <button
            type="button"
            onClick={() => { window.location.hash = '#resume'; window.location.reload(); }}
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-black/20 bg-black/5 text-black/80 hover:bg-black/10 hover:border-black/35 transition-all duration-200 cursor-pointer select-none text-center font-medium"
          >
            在线阅读简历
          </button>

          <a
            href="/resume.pdf"
            download="凌欣悦简历.pdf"
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-black/35 text-black hover:bg-black/10 transition-all duration-200 text-center cursor-pointer select-none font-medium"
          >
            下载简历
          </a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
