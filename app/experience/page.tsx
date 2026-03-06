"use client";

import Navbar from "../components/Navbar";
import AnimatedSection from "../components/AnimatedSection";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

// 工作经历数据
const experiences = [
  {
    id: "tianshihui",
    company: "东莞天使会",
    position: "产业生态经理",
    period: "2025.06 - 至今",
    location: "东莞",
    type: "to G",
    tags: ["产业研究", "战略转型", "政企方案", "产品设计", "赛事运营", "资源整合", "方法论沉淀"],
    responsibilities: [
      {
        title: "战略洞察与产业研究",
        content: "结合前端业务与客户需求，独立开展定向产业研究，绘制图谱、梳理企业清单、设计赛题；跟踪趋势赋能内部与对外合作。沉淀方法论并组织内训，提升团队产业洞察力，助力公司战略转型。",
      },
      {
        title: "体系搭建与产品开发",
        content: "带领团队2个月完成新业务品牌「小巨人商学院」从0到1规划，设计产品矩阵与输出业务手册，助力推广；同时负责标准化提炼与包装公司过往已验证的产品及服务，支持外部团队实现模式复制与落地。",
      },
      {
        title: "政府与国企方案策划",
        content: "独立完成多份被采纳的政企方案，包括推动南城街道出台数据要素赋能制造业的政策提案、南方电网成果转化生态运营方案，及省级赛事产业对接会方案、产品出海国际论坛方案等，具备政策理解与公文写作能力。",
      },
      {
        title: "大型赛事全流程运营",
        content: "深度参与省级创新创业大赛全流程运营，独立负责8场全国推介会的策划执行及选手全周期对接，服务超400个优质项目成员，建立并持续维护信任关系，运营覆盖企业与创客的资源库，赛事满意度达95%以上。",
      },
    ],
  },
  {
    id: "jiangbolong",
    company: "深圳市江波龙电子股份有限公司",
    position: "品牌营销实习生",
    period: "2024.09 - 2025.04",
    location: "深圳",
    type: "to C",
    tags: ["品牌维护", "档案管理", "资源库运营", "媒体对接", "文案创作", "项目管理", "创意策划"],
    responsibilities: [
      {
        title: "媒体对接与文案创作",
        content: "学习接待礼仪与谈判技巧，参与媒体接待与采访工作；梳理媒体资源，包括媒体文章、合作资源、KOL信息等；熟悉品牌风格、了解产品信息，据此创作品牌相关的内宣文案，保证文案信息准确与符合品牌形象。",
      },
      {
        title: "品牌维护与活动支持",
        content: "搭建公司档案库，负责公司品牌相关文件资产的整理、归档、更新与上传工作，确保资料的持续性和可追溯性；参与与协助公司线下活动的前期资料收集、礼品物料统计、现场工作执行，确保活动顺利进行。",
      },
      {
        title: "创意策划与项目管理",
        content: "独立负责2024年度「媒体答谢会」全流程策划与执行，统筹内容设计、资源对接、现场调度及后期复盘。活动形式新颖、氛围轻松，获得媒体积极反馈，有效达成品牌传播与资源拓展目标。",
      },
    ],
  },
  {
    id: "sikete",
    company: "深圳思珂特教育公司",
    position: "产品运营实习生",
    period: "2022.04 - 2022.08",
    location: "深圳",
    type: "to B",
    tags: ["产品运营", "全周期运营", "用户体验设计", "SOP搭建", "体系化", "线下交付"],
    responsibilities: [
      {
        title: "活动产品全周期运营",
        content: "负责「Hi World!世界文化日2022中国站」产品全周期运营，参与共创会头脑风暴，实现产品创意包装；活动报名人数250+，综合NPS（净推荐值）达41.62%，用户体验评分达到4.44分（满分5分）。",
      },
      {
        title: "体系搭建与线下交付",
        content: "主导搭建评委管理体系（面试-培训-执行-复盘），形成标准化SOP；独立负责支线环节「教练论坛」，以用户体验视角完成方案设计、场地规划、流程设定、内容生产等工作，统筹线下交付与执行，确保落地效果。",
      },
    ],
  },
  {
    id: "xier",
    company: "广东希尔传媒投资股份有限公司",
    position: "市场策划实习生",
    period: "2020.09 - 2020.12",
    location: "珠海",
    type: "其他",
    tags: ["项目监测", "投标支持", "方案策划", "媒介策略"],
    responsibilities: [
      {
        title: "项目监测",
        content: "负责每日项目监测，评估合适的招标项目，并参与投标文件的制作、封装、邮寄等标书活动。",
      },
      {
        title: "投放策划",
        content: "根据客户推广需求，搜集客户相关信息资料，掌握各媒介特性，以PPT形式为客户制作广告媒介投放方案。",
      },
    ],
  },
  {
    id: "chali",
    company: "广州查理信息科技有限公司",
    position: "媒介推广实习生",
    period: "2020.01 - 2020.07",
    location: "广州（线上）",
    type: "其他",
    tags: ["达人运营", "内容平台", "UGC生态", "流量增长", "用户增长", "线上协作"],
    responsibilities: [
      {
        title: "达人开拓与接洽沟通",
        content: "熟悉平台的内容版块，从各内容版块需求出发通过微博、小红书、哔哩哔哩等各大网络媒介挖掘优质视频内容创作者；对所搜集的创作者在线上向其发起合作意向并接洽沟通，共与将近300位创作者沟通合作，成功邀请到107位创作者入驻到公司平台，并积极维护增加其粘性，由此丰富站内UGC内容，为公司平台开拓客户群，引入流量，提升平台品牌的关注度与影响力。",
      },
    ],
  },
];

// 时间轴导航
function TimelineNav({ activeIndex, onSelect }: { activeIndex: number; onSelect: (index: number) => void }) {
  return (
    <div className="sticky top-24 bg-white border border-[#E8E4DD] rounded-xl p-4 mb-8">
      <div className="flex items-center justify-between overflow-x-auto gap-4 pb-2">
        {experiences.map((exp, index) => (
          <button
            key={exp.id}
            onClick={() => onSelect(index)}
            className={`flex-shrink-0 flex flex-col items-center gap-2 p-3 rounded-lg transition-all min-w-[100px] ${
              activeIndex === index
                ? "bg-[#2D4A3E] text-white"
                : "hover:bg-[#F5F1EA] text-[#6B6B6B]"
            }`}
          >
            <span className="text-xs font-medium">{exp.period.split(" - ")[0]}</span>
            <span className="text-sm font-semibold truncate max-w-[80px]">{exp.company.slice(0, 4)}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              activeIndex === index ? "bg-white/20" : "bg-[#E8E4DD]"
            }`}>
              {exp.type}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// 经历卡片
function ExperienceCard({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <AnimatedSection delay={index * 0.1}>
      <div
        id={experience.id}
        className={`grid lg:grid-cols-2 gap-8 items-start ${
          isEven ? "" : "lg:flex-row-reverse"
        }`}
      >
        {/* 信息区 */}
        <div className={`${isEven ? "lg:order-1" : "lg:order-2"}`}>
          <div className="bg-white border border-[#E8E4DD] rounded-xl p-6 lg:p-8">
            {/* 头部信息 */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#2D4A3E] mb-2">{experience.company}</h3>
                <p className="text-lg text-[#D4A574] font-medium">{experience.position}</p>
              </div>
              <span className="px-3 py-1 bg-[#F5F1EA] text-[#2D4A3E] rounded-full text-xs font-medium">
                {experience.type}
              </span>
            </div>

            {/* 时间地点 */}
            <div className="flex flex-wrap gap-4 mb-6 text-sm text-[#6B6B6B]">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-[#D4A574]" />
                <span>{experience.period}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-[#D4A574]" />
                <span>{experience.location}</span>
              </div>
            </div>

            {/* 标签 */}
            <div className="flex flex-wrap gap-2 mb-6">
              {experience.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-[#F5F1EA] text-[#4A4A4A] rounded-full text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 职责描述 */}
            <div className="space-y-4">
              {experience.responsibilities.map((resp, i) => (
                <div key={i} className="border-l-2 border-[#D4A574] pl-4">
                  <h4 className="font-semibold text-[#2D4A3E] mb-1">{resp.title}</h4>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">{resp.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 图片区 */}
        <div className={`${isEven ? "lg:order-2" : "lg:order-1"}`}>
          <div className="bg-[#F5F1EA] border border-[#E8E4DD] rounded-xl p-6 h-full min-h-[300px] flex items-center justify-center">
            <div className="text-center text-[#9B9B9B]">
              <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-[#2D4A3E]">
                  {experience.company.slice(0, 1)}
                </span>
              </div>
              <p className="text-sm">{experience.company}</p>
              <p className="text-xs mt-2">工作场景图片</p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

// 主页面
export default function ExperiencePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelect = (index: number) => {
    setActiveIndex(index);
    const element = document.getElementById(experiences[index].id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F1EA]">
      <Navbar />

      {/* 页面标题 */}
      <div className="pt-32 pb-8 text-center">
        <h1 className="text-4xl font-bold text-[#2D4A3E] mb-4" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
          工作经历
        </h1>
        <p className="text-[#6B6B6B]">五段轨迹 · 从执行到战略的进阶</p>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pb-20">
        {/* 视角说明 */}
        <AnimatedSection>
          <div className="bg-[#2D4A3E] text-white rounded-xl p-6 mb-8">
            <p className="text-center leading-relaxed">
              分别在 <span className="text-[#D4A574] font-semibold">to C</span>、
              <span className="text-[#D4A574] font-semibold">to B</span>、
              <span className="text-[#D4A574] font-semibold">to G</span> 的企业有过工作经历，
              具备消费者、企业与政府的三维视角，擅长在复杂生态中定位价值并设计共赢方案。
            </p>
          </div>
        </AnimatedSection>

        {/* 时间轴导航 */}
        <TimelineNav activeIndex={activeIndex} onSelect={handleSelect} />

        {/* 经历列表 */}
        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.3}>
          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A574] text-white rounded-lg hover:bg-[#c49a6a] transition-colors"
            >
              查看项目案例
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
