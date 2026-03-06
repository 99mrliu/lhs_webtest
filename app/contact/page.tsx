"use client";

import Navbar from "../components/Navbar";
import AnimatedSection from "../components/AnimatedSection";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Download } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("zsxiann@163.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "邮箱",
      value: "zsxiann@163.com",
      action: "复制",
      onClick: handleCopyEmail,
    },
    {
      icon: Phone,
      label: "手机",
      value: "15019997381",
      action: "拨打",
      href: "tel:15019997381",
    },
    {
      icon: MapPin,
      label: "现居",
      value: "广州",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F1EA]">
      <Navbar />

      {/* 页面标题 */}
      <div className="pt-32 pb-12 text-center">
        <h1 className="text-4xl font-bold text-[#2D4A3E] mb-4" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
          联系我
        </h1>
        <p className="text-[#6B6B6B]">期待与您的交流与合作</p>
      </div>

      <div className="max-w-[800px] mx-auto px-6 pb-20">
        <AnimatedSection>
          <div className="bg-white border border-[#E8E4DD] rounded-2xl p-8 lg:p-12">
            {/* 联系信息卡片 */}
            <div className="grid gap-6 mb-12">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-[#F5F1EA] rounded-xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-[#2D4A3E] rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-[#9B9B9B] mb-1">{item.label}</div>
                    <div className="text-lg font-medium text-[#2D4A3E]">{item.value}</div>
                  </div>
                  {item.action && (
                    item.onClick ? (
                      <button
                        onClick={item.onClick}
                        className="flex items-center gap-1 px-4 py-2 bg-[#2D4A3E] text-white rounded-lg text-sm hover:bg-[#1f352c] transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4" />
                            已复制
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            复制
                          </>
                        )}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        className="px-4 py-2 bg-[#2D4A3E] text-white rounded-lg text-sm hover:bg-[#1f352c] transition-colors"
                      >
                        {item.action}
                      </a>
                    )
                  )}
                </motion.div>
              ))}
            </div>

            {/* 微信二维码区域 */}
            <div className="border-t border-[#E8E4DD] pt-8">
              <h3 className="text-lg font-semibold text-[#2D4A3E] mb-6 text-center">微信扫码添加</h3>
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-[#F5F1EA] rounded-xl flex items-center justify-center border-2 border-dashed border-[#D4A574]">
                  <div className="text-center text-[#9B9B9B]">
                    <div className="w-16 h-16 mx-auto mb-2 bg-white rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📱</span>
                    </div>
                    <p className="text-sm">微信二维码</p>
                    <p className="text-xs mt-1">请上传您的微信二维码图片</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 下载简历 */}
            <div className="border-t border-[#E8E4DD] pt-8 mt-8">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <span className="text-[#6B6B6B]">想要更全面地了解我？</span>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#D4A574] text-white rounded-lg hover:bg-[#c49a6a] transition-colors">
                  <Download className="w-4 h-4" />
                  下载完整简历（PDF）
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* 职业信条 */}
        <AnimatedSection delay={0.2}>
          <div className="mt-12 text-center">
            <p className="text-lg text-[#6B6B6B] italic">
              "用研究理解世界，用AI拓展边界，用策划连接价值"
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-[#9B9B9B] text-sm border-t border-[#E8E4DD]">
        <p>© 2025 钟淑娴. All rights reserved.</p>
      </footer>
    </main>
  );
}
