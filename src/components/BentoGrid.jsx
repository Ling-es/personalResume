import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

const BentoGrid = () => {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  // 负值 y：随滚动向上平移（视差），避免正值把图层下移造成顶部露底
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <motion.div
      className="w-full max-w-6xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="film-grid pt-14 md:pt-16" variants={containerVariants}>

        {/* ============================================================
            01  HEADER  — 超大姓名 + 宣言 + 状态
        ============================================================ */}
        <motion.div
          className="col-span-4 flex flex-col justify-end gap-6 pb-2"
          variants={cardVariants}
        >
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1 min-w-0">
              <motion.h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <span className="text-black/90">凌</span>
                <span className="text-black/90">欣</span>
                <span className="text-black/90">悦</span>
              </motion.h1>
            </div>

            {/* 照片 - 从下向上滑动显示 + 滚动视差（图层放大铺满，避免露底灰边） */}
            <div
              ref={imageRef}
              className="relative isolate w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 overflow-hidden rounded-2xl border border-black/20 shrink-0 bg-neutral-900"
            >
              <motion.div
                className="absolute inset-0 z-20 bg-white"
                initial={{ scaleY: 1, transformOrigin: 'top' }}
                animate={{ scaleY: 0, transformOrigin: 'top' }}
                transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
              />
              <motion.div
                className="pointer-events-none absolute inset-0 will-change-transform"
                style={{ y: imageY }}
              >
                <div className="absolute left-1/2 top-1/2 h-[122%] w-[122%] max-w-none -translate-x-1/2 -translate-y-1/2">
                  <img
                    src="/profile.png"
                    alt="Profile"
                    className="block h-full w-full object-cover object-center select-none"
                    draggable={false}
                  />
                </div>
              </motion.div>
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 z-10 [mask-image:radial-gradient(circle_at_center,transparent_35%,black_75%)] blur-sm" />
            </div>
          </div>

          <motion.div
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            <div>
              <p className="text-[13px] md:text-base text-black/50 font-light leading-relaxed max-w-xl">
                前端工程师&nbsp;&nbsp;/&nbsp;&nbsp;创意开发者&nbsp;&nbsp;/&nbsp;&nbsp;把想法变成顺滑有灵魂的产品
              </p>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] text-black/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              <span>Open to opportunities</span>
            </div>
          </motion.div>
        </motion.div>

        {/* ============================================================
            02  ABOUT  — 核心宣言 + 技术标签
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 row-span-2 md:col-span-4 lg:col-span-6 p-6 md:p-8 lg:p-10 flex flex-col justify-between"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <div>
            <p className="film-label mb-5">About</p>
            <p className="text-[22px] md:text-[28px] lg:text-[32px] font-light text-black/90 leading-[1.35] tracking-tight">
              擅长把抽象的想法变成
              <br />
              <span className="film-accent font-medium">顺滑</span>
              &nbsp;、
              <span className="film-accent font-medium">有灵魂</span>
              &nbsp;的交互体验。
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-8">
            {['Vue · Javascript', 'Motion & Micro-interactions', 'Design Systems', '3D Web'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-[11px] text-black/45 border border-black/[0.08] hover:border-black/[0.18] hover:text-black/70 transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            03  SKILLS  — 2×2 技能小卡
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 row-span-2 md:col-span-2 lg:col-span-2 p-5 flex flex-col justify-between"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <p className="film-label">Skills</p>

          <div className="mt-4 space-y-2">
            {[
              { title: 'Frontend', desc: 'Vue, Vite, Tailwind, React' },
              { title: '3D & Motion', desc: 'Three.js, Framer Motion, GSAP' },
              { title: 'Design', desc: 'Figma, Prototyping, Design Systems' },
              { title: 'Engineering', desc: 'Clean code, DX, Git' },
            ].map(({ title, desc }) => (
              <div
                key={title}
                className="group flex items-start gap-3 px-3 py-2.5 rounded-xl border border-black/[0.04] hover:border-black/[0.1] hover:bg-black/[0.025] transition-all duration-300"
              >
                <div className="mt-0.5 h-[3px] w-[3px] rounded-full bg-black/20 group-hover:bg-black/40 transition-colors mt-[7px] shrink-0" />
                <div>
                  <p className="text-[11px] font-medium text-black/70">{title}</p>
                  <p className="text-[10px] text-black/25 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            04  FOCUS  — 创意方向
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 row-span-2 md:col-span-2 lg:col-span-2 p-5 flex flex-col justify-between"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <p className="film-label">Focus</p>
          <div className="mt-4 space-y-3">
            {[
              '交互叙事页面',
              '数据可视化体验',
              '设计系统与规范',
              '动效与微交互',
            ].map((item, i) => (
              <div key={item} className="flex items-center gap-3 group cursor-default">
                <span className="text-[10px] text-black/[0.15] font-mono w-4 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[13px] font-light text-black/55 group-hover:text-black/85 transition-colors duration-300">{item}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ============================================================
            05  EDUCATION  — 教育背景
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 md:col-span-3 lg:col-span-5 p-5 flex flex-col"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <p className="film-label">Education</p>
          </div>

          <div className="space-y-5">
            {/* Education 01 - 硕士 */}
            <div className="flex gap-4">
              <div className="film-line" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <p className="text-[13px] font-medium text-black/80">诺丁汉大学 / 计算机科学 / 硕士</p>
                  <span className="film-date shrink-0">2024.09 — 2025.12</span>
                </div>
              </div>
            </div>

            {/* Education 02 - 学士 */}
            <div className="flex gap-4">
              <div className="film-line" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <p className="text-[13px] font-medium text-black/80">北京工业大学耿丹学院 / 计算机科学与技术 / 学士</p>
                  <span className="film-date shrink-0">2020.09 — 2024.06</span>
                </div>
              </div>
            </div>

            {/* Language */}
            <div className="flex gap-4">
              <div className="film-line" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-black/50 leading-relaxed">
                  英语流利，IELTS 6.0
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ============================================================
            06  EXPERIENCE  — 实习经历
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 md:col-span-3 lg:col-span-5 p-5 flex flex-col"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <p className="film-label">Experience</p>
            <span className="film-date">2022.07 — 2022.08</span>
          </div>

          <div className="flex gap-4 flex-1">
            <div className="film-line" />
            <div>
              <p className="text-[13px] font-medium text-black/80">前端工程师 · 某某科技</p>
              <p className="mt-1.5 text-[11px] text-black/50 leading-relaxed">
                参与 IDC 流量监测系统开发，实时展示网络流量波形；实现响应式布局，
                <br className="hidden sm:block" />
                确保监控大屏在 PC / 平板等不同分辨率设备上的流畅展示。
              </p>
            </div>
          </div>
        </motion.section>

        {/* ============================================================
            07  PROJECTS  — 项目经历
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 md:col-span-3 lg:col-span-5 p-5 flex flex-col"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <p className="film-label">Projects</p>
          </div>

          <div className="space-y-5">
            {/* Project 01 */}
            <div className="flex gap-4">
              <div className="film-line" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <p className="text-[13px] font-medium text-black/80">在线判题系统</p>
                  <span className="film-date shrink-0">2024.2 — 2024.5</span>
                </div>
                <p className="mt-1 text-[10px] text-black/40 mb-1.5">SPRINGBOOTS · VUE3 · MYSQL</p>
                <p className="text-[11px] text-black/50 leading-relaxed">
                  设计并实现完整前后端系统，支持 Java / Python 在线评测。
                </p>
              </div>
            </div>

            {/* Project 02 */}
            <div className="flex gap-4">
              <div className="film-line" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <p className="text-[13px] font-medium text-black/80">亚朵酒店微信小程序</p>
                  <span className="film-date shrink-0">2023.2 — 2023.3</span>
                </div>
                <p className="mt-1 text-[10px] text-black/40 mb-1.5">JAVASCRIPT · WXML · WXSS</p>
                <p className="text-[11px] text-black/50 leading-relaxed">
                  基于原生技术栈开发的酒店预订小程序，独立实现高保真交互界面与自定义组件封装。
                </p>
              </div>
            </div>

            {/* Project 03 */}
            <div className="flex gap-4">
              <div className="film-line" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <p className="text-[13px] font-medium text-black/80">Commit-Reveal 投票协议攻防分析</p>
                  <span className="film-date shrink-0">2025.5 — 2025.9</span>
                </div>
                <p className="mt-1 text-[10px] text-black/40 mb-1.5">PYTHON · 网络安全</p>
                <p className="text-[11px] text-black/50 leading-relaxed">
                  构建 Python 仿真平台，定量分析协议脆弱性并验证多种防御机制的有效性。
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ============================================================
            08  CONTACT  — 极简 CTA
        ============================================================ */}
        <motion.section
          className="film-card col-span-4 md:col-span-1 lg:col-span-2 p-5 flex flex-col justify-between"
          variants={cardVariants}
          whileHover={{ borderColor: 'rgba(232,196,124,0.2)' }}
        >
          <div>
            <p className="film-label">Contact</p>
            <p className="mt-4 text-[15px] font-light text-black/60 leading-snug">
              一起做点
              <br />
              <span className="film-accent font-medium">好玩的</span>
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href="mailto:nelson2430@163.com"
              className="group flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-medium border border-black/[0.1] text-black/70 hover:border-black/30 hover:text-black hover:bg-black/[0.04] transition-all duration-300"
            >
              <span className="h-1 w-1 rounded-full bg-black/30 group-hover:bg-black/60 transition-colors" />
              nelson2430@163.com
            </a>
            <p className="text-[10px] text-black/40 text-center leading-relaxed px-2">
              欢迎任何关于创意交互、产品体验或设计系统的想法
            </p>
          </div>
        </motion.section>

      </motion.div>

      {/* 返回首页按钮 */}
      <button
        type="button"
        onClick={() => { window.location.hash = ''; window.location.reload(); }}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 bg-black/40 text-black/60 text-xs font-medium tracking-wider backdrop-blur-md hover:bg-black/60 hover:text-black/90 hover:border-black/30 transition-all duration-200 cursor-pointer select-none"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 5l-7 7 7 7"/>
        </svg>
        返回首页
      </button>

    </motion.div>
  );
};

export default BentoGrid;
