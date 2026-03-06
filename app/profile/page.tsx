"use client";

import Navbar from "../components/Navbar";
import AnimatedSection, { AnimatedStagger, AnimatedItem } from "../components/AnimatedSection";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Calendar, GraduationCap, ArrowRight, Cpu, Target, Settings, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

// 基础信息组件
function BasicInfo() {
  return (
    <section id="basic-info" className="py-20 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-[#2D4A3E] mb-12 text-center" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
            基础信息
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[320px_1fr] gap-8">
          {/* 左侧个人信息卡 */}
          <AnimatedSection delay={0.1}>
            <div className="bg-white border border-[#E8E4DD] rounded-xl p-6 lg:p-8 sticky top-24">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#2D4A3E] to-[#3D4F6F] rounded-full flex items-center justify-center">
                <span className="text-4xl text-white font-bold">钟</span>
              </div>
              <h3 className="text-2xl font-bold text-[#2D4A3E] text-center mb-6" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
                钟淑娴
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <Calendar className="w-4 h-4 text-[#D4A574]" />
                  <span>1999.10</span>
                </div>
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <MapPin className="w-4 h-4 text-[#D4A574]" />
                  <span>籍贯：东莞 | 现居：广州</span>
                </div>
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <Mail className="w-4 h-4 text-[#D4A574]" />
                  <span>zsxiann@163.com</span>
                </div>
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <Phone className="w-4 h-4 text-[#D4A574]" />
                  <span>150****7381</span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* 右侧教育时间轴 */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white border border-[#E8E4DD] rounded-xl p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-[#2D4A3E] mb-8 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#D4A574]" />
                教育轨迹
              </h3>
              
              <div className="relative">
                {/* 时间轴线 */}
                <div className="absolute left-[19px] top-8 bottom-8 w-0.5 bg-[#E8E4DD]" />
                
                {/* 本科 */}
                <div className="relative flex gap-6 mb-8">
                  <div className="w-10 h-10 rounded-full bg-[#E8E4DD] border-4 border-white shadow-sm flex items-center justify-center z-10">
                    <div className="w-3 h-3 rounded-full bg-[#9B9B9B]" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="text-sm text-[#9B9B9B] mb-1">2017 - 2021</div>
                    <h4 className="text-lg font-semibold text-[#4A4A4A] mb-1">北京师范大学珠海分校</h4>
                    <p className="text-[#6B6B6B]">文化产业管理 | 本科</p>
                  </div>
                </div>

                {/* 硕士 */}
                <div className="relative flex gap-6">
                  <div className="w-10 h-10 rounded-full bg-[#2D4A3E] border-4 border-white shadow-md flex items-center justify-center z-10">
                    <div className="w-3 h-3 rounded-full bg-white" />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="text-sm text-[#D4A574] mb-1 font-medium">2021 - 2024</div>
                    <h4 className="text-lg font-semibold text-[#2D4A3E] mb-1">暨南大学</h4>
                    <p className="text-[#4A4A4A]">文化创意与文化产业 | 硕士</p>
                    <p className="text-sm text-[#D4A574] mt-2">自主考研 · 排名第二</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// 价值定位组件
function ValuePosition() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = [
    {
      icon: Cpu,
      title: "我的差异化配置",
      items: [
        "产业背景 + 社会文化视角",
        "品牌经验 + 产品运营思维",
        "政府项目 + 战略研究能力",
        "AI工具 + 方法论沉淀",
      ],
    },
    {
      icon: Target,
      title: "我的配置环境",
      items: [
        "战略决策需要「研究顾问」",
        "品牌体系需要「资产管家」",
        "跨界项目需要「翻译者」",
        "复杂信息需要「文案转化者」",
        "项目落地需要「执行操盘手」",
        "组织需要「方法论沉淀者」",
      ],
    },
    {
      icon: Settings,
      title: "我的运行方式",
      items: ["解构 → 问题本质定义", "重构 → 可行方案蓝图", "交付 → 可持续运营体系"],
      isProcess: true,
    },
  ];

  return (
    <section id="value-position" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-[#2D4A3E] mb-12 text-center" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
            价值定位
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div
                className={`bg-[#F5F1EA] border border-[#E8E4DD] rounded-xl p-6 h-full transition-all duration-300 ${
                  hoveredCard !== null && hoveredCard !== index ? "opacity-60" : ""
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#2D4A3E] flex items-center justify-center">
                    <card.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#2D4A3E]">{card.title}</h3>
                </div>

                {card.isProcess ? (
                  <div className="space-y-4">
                    {card.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#D4A574] text-white flex items-center justify-center text-sm font-medium">
                          {i + 1}
                        </div>
                        <span className="text-[#4A4A4A]">{item}</span>
                        {i < card.items.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-[#D4A574] ml-auto" />
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#4A4A4A]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4A574] mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// 能力光谱组件
function AbilitySpectrum() {
  const abilities = [
    { level: "战略层", desc: "洞察趋势，锚定方向", color: "bg-[#2D4A3E]" },
    { level: "策略层", desc: "架构方案，统筹资源", color: "bg-[#D4A574]" },
    { level: "执行层", desc: "精细运营，闭环交付", color: "bg-[#5A7A6A]" },
  ];

  return (
    <section id="ability-spectrum" className="py-20 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-[#2D4A3E] mb-12 text-center" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
            能力光谱
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 金字塔图示 */}
          <AnimatedSection delay={0.1}>
            <div className="relative flex flex-col items-center gap-4">
              {abilities.map((ability, index) => (
                <motion.div
                  key={index}
                  className={`${ability.color} text-white rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg`}
                  style={{
                    width: `${240 - index * 60}px`,
                    height: "64px",
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-center">
                    <div className="font-semibold">{ability.level}</div>
                    <div className="text-xs opacity-80">{ability.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* 能力标签云 */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white border border-[#E8E4DD] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-[#2D4A3E] mb-6">核心能力</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "产业研究", "战略分析", "政策解读", "品牌策划",
                  "项目管理", "数据分析", "文案撰写", "AI工具应用",
                  "政企对接", "赛事运营", "产品设计", "团队协作",
                ].map((skill, index) => (
                  <motion.span
                    key={index}
                    className="px-4 py-2 bg-[#F5F1EA] text-[#4A4A4A] rounded-full text-sm hover:bg-[#2D4A3E] hover:text-white transition-colors cursor-default"
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// 工作哲学组件
function WorkPhilosophy() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const philosophies = [
    {
      title: "人与事的连接",
      content: "不做孤立的执行，做有脉络的创造",
    },
    {
      title: "现在与未来的连接",
      content: "不追求即时反馈，投资复利能力",
    },
    {
      title: "个体与系统的连接",
      content: "用AI放大个体，用协作放大价值",
    },
  ];

  return (
    <section id="work-philosophy" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-[800px] mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-[#2D4A3E] text-white rounded-full text-sm mb-6">
              INFJ · 理想主义实用派
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-[#2D4A3E] leading-relaxed" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
              "在不确定中寻找确定性的脉络，
              <br />
              用工具理性服务于价值理性"
            </h2>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="space-y-4">
            {philosophies.map((item, index) => (
              <motion.div
                key={index}
                className="border border-[#E8E4DD] rounded-xl overflow-hidden"
                initial={false}
              >
                <button
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F5F1EA] transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-medium text-[#2D4A3E]">{item.title}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-[#D4A574]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#9B9B9B]" />
                  )}
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 text-[#6B6B6B]">{item.content}</div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={0.3}>
          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A574] text-white rounded-lg hover:bg-[#c49a6a] transition-colors"
            >
              了解我的实战项目
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// 锚点导航
function AnchorNav() {
  const anchors = [
    { id: "basic-info", label: "基础信息" },
    { id: "value-position", label: "价值定位" },
    { id: "ability-spectrum", label: "能力光谱" },
    { id: "work-philosophy", label: "工作哲学" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:block">
      <div className="flex flex-col gap-3">
        {anchors.map((anchor) => (
          <button
            key={anchor.id}
            onClick={() => scrollToSection(anchor.id)}
            className="group flex items-center gap-2"
          >
            <span className="opacity-0 group-hover:opacity-100 text-xs text-[#6B6B6B] transition-opacity whitespace-nowrap">
              {anchor.label}
            </span>
            <div className="w-2 h-2 rounded-full bg-[#E8E4DD] group-hover:bg-[#2D4A3E] transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );
}

// 主页面
export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA]">
      <Navbar />
      <AnchorNav />
      
      {/* 页面标题 */}
      <div className="pt-32 pb-12 text-center">
        <h1 className="text-4xl font-bold text-[#2D4A3E] mb-4" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
          我的画像
        </h1>
        <p className="text-[#6B6B6B]">了解我的背景、能力与工作方式</p>
      </div>

      <BasicInfo />
      <ValuePosition />
      <AbilitySpectrum />
      <WorkPhilosophy />

      {/* Footer */}
      <footer className="py-8 text-center text-[#9B9B9B] text-sm border-t border-[#E8E4DD]">
        <p>© 2025 钟淑娴. All rights reserved.</p>
      </footer>
    </main>
  );
}
