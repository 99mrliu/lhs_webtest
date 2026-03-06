"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5F1EA] to-[#EDE8DF]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 1 }}
          className="absolute top-20 left-10 text-[20rem] font-bold text-[#2D4A3E] select-none"
          style={{ fontFamily: 'var(--font-noto-serif-sc)' }}
        >
          智
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute bottom-20 right-10 text-[20rem] font-bold text-[#2D4A3E] select-none"
          style={{ fontFamily: 'var(--font-noto-serif-sc)' }}
        >
          识
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white/80 backdrop-blur-sm rounded-full border border-[#E8E4DD]"
        >
          <Sparkles className="w-4 h-4 text-[#D4A574]" />
          <span className="text-sm text-[#6B6B6B]">现代东方智识主义</span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2D4A3E] mb-6 leading-relaxed tracking-wide"
          style={{ fontFamily: 'var(--font-noto-serif-sc)' }}
        >
          用研究理解世界
          <br />
          <span className="text-[#D4A574]">用AI拓展边界</span>
          <br />
          用策划连接价值
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg text-[#6B6B6B] mb-12 max-w-[600px] mx-auto leading-relaxed"
        >
          一个能用理性框架驾驭创意、用AI工具放大价值的"智识策展人"
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#2D4A3E] text-white rounded-lg text-base font-medium hover:bg-[#1f352c] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            进入探索
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </Link>
        </motion.div>

        {/* Name signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 text-[#9B9B9B] text-sm tracking-widest"
        >
          <span className="text-[#2D4A3E] font-medium">钟淑娴</span>
          <span className="mx-3">·</span>
          <span>产业生态经理</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-[#D4A574] rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-[#D4A574] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
