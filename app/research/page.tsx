"use client";

import Navbar from "../components/Navbar";
import AnimatedSection from "../components/AnimatedSection";
import { motion } from "framer-motion";
import { BookOpen, Award, FileText, ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";

// 论文数据
const papers = [
  {
    title: "《衍生综艺兴起，呼唤IP共创的实现》",
    authors: "郑焕钊（导师），钟淑娴",
    publication: "文汇报",
    date: "2024年3月8日",
    value: [
      "关注文化IP的衍生开发模式",
      "分析内容产业的价值链重构",
      "对应当前工作内容：产业研究中的商业模式分析",
    ],
  },
  {
    title: "《保护、传承、传播与活化：非物质文化遗产四组概念的厘清》",
    authors: "郑焕钊（导师），钟淑娴",
    publication: "艺术管理（期刊）",
    date: "2024年9月15日",
    value: [
      "概念辨析的方法论训练",
      "文化政策的学术视角",
      "对应当前工作内容：政府方案中的概念界定与政策话语",
    ],
  },
];

// 会议数据
const conferences = [
  {
    title: "《从媒介特性探析影视对非物质文化遗产的活化逻辑》",
    status: "独立撰写，获2024年中国艺术学理论学会艺术管理专业委员会第十二届年会学术论文比赛三等奖",
    date: "2024年6月16日",
    value: [
      "独立研究能力的证明",
      "媒介分析与内容运营的结合",
    ],
  },
  {
    title: "《端午节赛龙舟的当代实践及其仪式表征》",
    status: "独立撰写，入围广东省博物馆「民俗文物与民俗文化传承」学术研讨会，受邀出席汇报交流",
    date: "2024年8月31日",
    value: [
      "独立研究 + 公开汇报能力",
      "传统文化当代转化的案例研究",
      "对应当前工作内容：文创产品开发中的文化元素提取",
    ],
  },
];

// 研究理念转化
const transformations = [
  {
    from: "文献综述",
    to: "产业信息筛选与整合能力",
  },
  {
    from: "概念辨析",
    to: "商业逻辑梳理与定义能力",
  },
  {
    from: "论证写作",
    to: "方案撰写与汇报表达能力",
  },
];

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA]">
      <Navbar />

      {/* 页面标题 */}
      <div className="pt-32 pb-12 text-center">
        <h1 className="text-4xl font-bold text-[#2D4A3E] mb-4" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
          研究洞察
        </h1>
        <p className="text-[#6B6B6B]">学术训练 · 思维方法 · 研究能力</p>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 pb-20">
        {/* 研究理念 */}
        <AnimatedSection>
          <div className="bg-gradient-to-br from-[#2D4A3E] to-[#3D4F6F] rounded-2xl p-8 lg:p-12 text-white mb-12">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-[#D4A574]" />
              <h2 className="text-2xl font-bold">研究理念</h2>
            </div>
            <p className="text-xl leading-relaxed mb-8">
              "学术研究不是象牙塔，而是理解复杂系统的训练场"
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              {transformations.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-sm text-[#D4A574] mb-2">{item.from}</div>
                  <div className="text-2xl mb-2">↓</div>
                  <div className="text-sm">{item.to}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* 已发表论文 */}
        <AnimatedSection delay={0.1}>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-[#2D4A3E]" />
              <h2 className="text-2xl font-bold text-[#2D4A3E]">已发表论文</h2>
            </div>

            <div className="space-y-6">
              {papers.map((paper, index) => (
                <motion.div
                  key={index}
                  className="bg-white border border-[#E8E4DD] rounded-xl p-6 hover:shadow-lg transition-shadow"
                  whileHover={{ y: -4 }}
                >
                  <h3 className="text-lg font-semibold text-[#2D4A3E] mb-4">{paper.title}</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-[#9B9B9B]">作者：</span>
                      <span className="text-[#4A4A4A]">{paper.authors}</span>
                    </div>
                    <div>
                      <span className="text-[#9B9B9B]">发表：</span>
                      <span className="text-[#4A4A4A]">{paper.publication}</span>
                    </div>
                    <div>
                      <span className="text-[#9B9B9B]">时间：</span>
                      <span className="text-[#4A4A4A]">{paper.date}</span>
                    </div>
                  </div>

                  <div className="border-t border-[#E8E4DD] pt-4">
                    <h4 className="text-sm font-medium text-[#2D4A3E] mb-2">研究价值：</h4>
                    <ul className="space-y-1">
                      {paper.value.map((v, i) => (
                        <li key={i} className="text-sm text-[#6B6B6B] flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#D4A574] mt-2 flex-shrink-0" />
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* 学术会议与获奖 */}
        <AnimatedSection delay={0.2}>
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-[#2D4A3E]" />
              <h2 className="text-2xl font-bold text-[#2D4A3E]">学术会议与获奖</h2>
            </div>

            <div className="space-y-6">
              {conferences.map((conf, index) => (
                <motion.div
                  key={index}
                  className="bg-white border border-[#E8E4DD] rounded-xl p-6 hover:shadow-lg transition-shadow"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#F5F1EA] rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-[#D4A574]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#2D4A3E] mb-2">{conf.title}</h3>
                      <p className="text-sm text-[#D4A574] mb-2">{conf.status}</p>
                      <p className="text-sm text-[#9B9B9B] mb-4">{conf.date}</p>
                      
                      <div className="bg-[#F5F1EA] rounded-lg p-4">
                        <h4 className="text-sm font-medium text-[#2D4A3E] mb-2">研究价值：</h4>
                        <ul className="space-y-1">
                          {conf.value.map((v, i) => (
                            <li key={i} className="text-sm text-[#6B6B6B] flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-[#D4A574] mt-2 flex-shrink-0" />
                              {v}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={0.3}>
          <div className="text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A574] text-white rounded-lg hover:bg-[#c49a6a] transition-colors"
            >
              联系我
              <ArrowRight className="w-4 h-4" />
            </Link>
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
