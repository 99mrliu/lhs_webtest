"use client";

import Navbar from "../components/Navbar";
import AnimatedSection from "../components/AnimatedSection";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Users, Lightbulb, Trophy, Award, Heart } from "lucide-react";
import Link from "next/link";

// 项目数据
const projects = [
  {
    id: "chanye",
    icon: BarChart3,
    title: "产业解码",
    subtitle: "用研究绘制战略地图",
    tags: ["产业研究", "产业图谱", "战略支持", "招商引资", "政策解读", "价值挖掘", "跨界翻译"],
    challenge: {
      title: "背景挑战",
      items: [
        "公司战略转型：公司（天使会）切入招商引资新赛道，需为政府提供前置产业研究、精准筛选客商、创新招商「打法」，但缺乏专业智库支撑，内部对新兴产业趋势和政策信号的解读能力不足。",
        "政府客户痛点：地方政府在招商大赛和产业对接中，急需精准定位赛道、绘制产业链全景、锁定目标企业，却缺少系统性的研究工具和可复用的方法论。",
      ],
    },
    actions: [
      {
        title: "政策解码",
        content: "深度拆解国家及广东、江西等省「十五五」规划产业部分的政策内容，提炼关键政策信号以及各地差异化发展重点，形成政策解读报告，支撑公司战略方向决策。",
      },
      {
        title: "产业图谱绘制",
        content: "已针对数控机床、工业机器人、数据产业、汽车产业、智能体产业5大领域，从宏观政策到微观企业层层拆解，绘制产业链全景图谱，标注关键环节、技术瓶颈及核心玩家，并以此为基础输出方案。",
      },
      {
        title: "企业清单建立",
        content: "基于图谱定向筛选并建立高质量企业清单（共覆盖800+家目标企业），标注合作意向、投资动态、技术优势，为政府招商和大赛对接提供精准靶向。",
      },
      {
        title: "方法论沉淀与内训",
        content: "将研究流程标准化，输出《产业研究SOP手册》和《产业链图谱绘制指南》，并组织1场团队内训，系统提升公司团队的产业认知能力，推动研究经验在公司内部复制。",
      },
    ],
    values: [
      { icon: "📊", text: "5份产业图谱：数控机床、工业机器人、数据产业、汽车产业、智能体产业" },
      { icon: "📋", text: "5份配套企业清单：累计收录800+家目标企业" },
      { icon: "📚", text: "1套方法论沉淀：《产业研究SOP手册》《产业链图谱绘制指南》" },
      { icon: "🎤", text: "1场内训分享：覆盖公司产业服务团队，获「最实用内训」评价" },
    ],
  },
  {
    id: "xietong",
    icon: Users,
    title: "协同创新",
    subtitle: "用机制激活组织效能",
    tags: ["横向协同", "机制创新", "组织增效", "流程标准化"],
    challenge: {
      title: "背景挑战",
      items: [
        "知识孤岛：项目经验沉淀在个人手中，新人入职后上手慢，团队整体能力参差不齐，无法快速复制成功模式。",
        "协作低效：跨部门协作时常出现责任推诿、信息断层，缺乏清晰的流程指引，导致项目推进受阻；公司内部缺少创新驱动的机制，内外循环不畅。",
      ],
    },
    actions: [
      {
        title: "天使会-跨部门协同机制设计与赛类项目流程标准化",
        content: "针对项目中的多部门协作，设计「输入→处理→输出」全流程闭环。明确各部门职责，设计责任矩阵，同步建立会议机制，确保信息透明、责任到人。将大赛运营经验标准化，输出《大赛全流程SOP手册》，涵盖部门分工、关键节点管控、标准作业程序，使后续活动筹备时间缩短30%。",
      },
      {
        title: "思珂特-评委管理体系搭建",
        content: "梳理从评委面试、培训、现场执行到赛后复盘的全流程，形成可视化流程图，确保每个环节有据可依。配套输出评分表、话术指南、突发情况处理预案等工具包，让新同事可快速上手执行，保障评委工作的专业性和一致性。",
      },
    ],
    values: [
      { icon: "📁", text: "2套协同机制文件：跨部门责任矩阵+会议机制设计；评委管理流程图+SOP手册" },
      { icon: "📘", text: "1个大赛SOP手册：覆盖赛事全流程的标准化操作指南" },
      { icon: "⏱", text: "新人上手效率提升：新人3天即可独立承担基础运营工作（原需1-2周）" },
      { icon: "🔁", text: "机制复用：方法论已在公司内部其他项目中推广" },
    ],
  },
  {
    id: "chanpin",
    icon: Lightbulb,
    title: "产品设计",
    subtitle: "用2个月极速搭建品牌",
    tags: ["从0到1品牌搭建", "产品体系设计", "客户洞察", "增长策略"],
    challenge: {
      title: "背景挑战",
      items: [
        "战略转型：公司（东莞天使会）成立「企业业务部」切入中小企业服务赛道，需在2个月内推出新业务品牌，抢占市场先机。",
        "零基础起步：团队无品牌搭建经验，人手紧缺，且缺乏对目标客户的深度理解。",
      ],
    },
    actions: [
      {
        title: "破局——构建差异化优势",
        content: "调研市面上同类企业服务机构（如创业黑马、谷仓学院、方太研究所等），分析其产品模式与盲区。据此锁定差异化定位，避开纯培训红海，主打深度服务。",
      },
      {
        title: "价值主张——树立「小巨人商学院」品牌",
        content: "紧扣国家「专精特新」政策热点，确立「小巨人商学院」品牌，传递「助力中小企业成长为小巨人」的核心价值。",
      },
      {
        title: "客户地图——四大层级客户洞察",
        content: "将客户划分为初创期、成长期、扩张期、成熟期四大层级。输出《中小企业痛点图谱》，明确各层级核心需求（如政策申报难、融资渠道窄、战略方向模糊等）。建立典型客户画像档案，指导后续产品设计。",
      },
      {
        title: "产品体系——从产品到增长全周期解决方案",
        content: "根据客户分层定制产品矩阵，设计「公开课引流→深度服务转化→长期陪跑复购」的增长路径，形成商业闭环。带领团队共同完成业务手册的全案策划与文案撰写，涵盖品牌故事、产品介绍、服务流程、合作案例等模块。",
      },
    ],
    values: [
      { icon: "⏱", text: "2个月极速上线：从0到1完成品牌搭建、产品设计、手册输出全流程" },
      { icon: "📘", text: "1本业务手册：被采纳为部门核心资料，在政企对接会中应用" },
      { icon: "🧩", text: "可复用的方法论：品牌搭建流程被公司内部作为案例参考" },
    ],
  },
  {
    id: "saishi",
    icon: Trophy,
    title: "赛事操盘",
    subtitle: "用精细运营服务400+项目",
    tags: ["赛事运营", "资源协调", "用户服务", "数据统计"],
    challenge: {
      title: "背景挑战",
      items: [
        "规模大、环节多：省级首届高层次人才创新创业大赛（电子信息专题赛），覆盖全国8场推介会，从资格审查、初赛到决赛，累计报名项目近4000个，需深度服务公司自主招募的400+核心项目成员。",
        "零容错要求：政府主办、多方关注，每一场活动需确保流程顺畅、选手体验好。",
        "周期长、细节杂：赛事持续6个月，涉及项目招募、资料收发、数据监控、会务执行、选手答疑、资源对接、招商落地等大量琐碎工作。",
      ],
    },
    actions: [
      {
        title: "赛事资料统筹与输出",
        content: "独立完成赛事全周期文档（方案、手册、项目表等）的撰写、整理与归档，保障材料规范统一、及时交付。",
      },
      {
        title: "数据跟踪与动态汇报",
        content: "每日监控项目报名数据，进行多维度统计与分析，为决策提供实时依据。",
      },
      {
        title: "全流程会务与现场执行",
        content: "独立负责5场线上线下推介会的全案跟进，统筹物料、流程、嘉宾邀约与现场动线；全程参与初赛、复赛、决赛现场保障，对接选手需求、协调资源，确保各环节进展顺利。",
      },
      {
        title: "选手关系与社群运营",
        content: "深度对接50余个参赛项目，提供从报名指导、政策解读到落地咨询的全周期服务，建立长期信任；运营200+人次选手社群，担任群主负责信息发布、答疑互动与关系维护，选手满意度95%+。",
      },
    ],
    values: [
      { icon: "📊", text: "服务规模：深度服务400+项目成员，累计对接咨询超1000次" },
      { icon: "🎤", text: "活动执行：独立负责5场推介会，0安全事故、0流程延误" },
      { icon: "📈", text: "数据成果：每日输出报名数据日报，支撑决策" },
      { icon: "😊", text: "用户口碑：赛事总体满意度95%+，多名选手赛后主动保持联系" },
      { icon: "📁", text: "资源沉淀：建立优质项目资源库，收录3000+家电子信息领域企业" },
    ],
  },
  {
    id: "pinpai",
    icon: Award,
    title: "品牌活动",
    subtitle: "用一场活动撬动传播杠杆",
    tags: ["品牌活动策划", "项目管理", "创意策划", "传播转化"],
    challenge: {
      title: "背景挑战",
      items: [
        "常规活动难出彩：年度媒体答谢会往往是「吃饭送礼」的标配，如何让见多识广的媒体人真正记住品牌、愿意持续合作？",
        "首次举办无经验：品牌部首次独立主办媒体答谢会，需在感谢2024年支持的同时，为2025年深度合作铺路。",
        "资源有限求实效：预算和人力有限，需以「小而美」的形式实现「大传播」效果。",
      ],
    },
    actions: [
      {
        title: "破题策划：用「体验」代替「饭局」",
        content: "核心洞察：媒体人日常参加无数饭局，真正稀缺的是「值得分享的体验」。决定设计「工厂探秘+茶文化研学+户外烧烤」的组合行程，让媒体在亲身参与中感受企业实力与文化。",
      },
      {
        title: "执行落地：细节把控塑造体验感",
        content: "参访环节：精心设计园区动线，安排技术骨干讲解，让媒体直观了解存储芯片从研发到测试的全流程。体验环节：茶文化研学中，邀请非遗传承人指导采茶炒茶，媒体老师亲手制作并带走自己的茶叶作品。情感升温：烧烤环节搭配歌手驻唱，穿插企业知识有奖问答，在轻松氛围中自然传递品牌信息；为每位媒体定制手写感谢卡。",
      },
      {
        title: "传播发酵：让媒体成为「自来水」",
        content: "内容素材：活动中设置多个拍照打卡点，鼓励媒体实时分享；安排专人抓拍精彩瞬间，活动结束2小时内输出精选照片包供传播使用。自发传播：活动当天朋友圈刷屏，多位媒体老师发布9宫格图文；更有媒体老师即兴用GPT创作藏头诗发群，引发二次传播。关系沉淀：活动后建立专属媒体社群，持续分享企业动态。",
      },
    ],
    values: [
      { icon: "👤", text: "1人独立统筹：从方案策划、资源对接到现场执行全流程负责" },
      { icon: "📸", text: "媒体朋友圈自发传播30+条，覆盖核心科技、财经、行业媒体人" },
      { icon: "💬", text: "活动后1个月内，新增3家深度合作媒体，2家媒体主动约访企业高管" },
      { icon: "📈", text: "品牌提及率在后续3个月的媒体报道中环比提升25%" },
      { icon: "🔄", text: "该活动形式被纳入品牌部年度保留项目，2025年将继续举办" },
    ],
  },
  {
    id: "yonghu",
    icon: Heart,
    title: "用户体验",
    subtitle: "用体验设计引领250+青少年文化探索",
    tags: ["用户体验设计", "独立环节操盘", "共创会脑暴", "用户情绪设计", "全周期运营"],
    challenge: {
      title: "背景挑战",
      items: [
        "用户群体特殊：面向小初阶段青少年，如何让好动、注意力易分散的孩子真正沉浸其中？",
        "教育性与趣味性平衡：学术活动易陷入枯燥说教，纯娱乐又失去教育价值。",
        "多角色需求兼顾：学生要好玩、教练要干货、家长要安全。",
      ],
    },
    actions: [
      {
        title: "产品全周期运营：从共创会到现场落地",
        content: "共创会引导：参与2天闭门共创会，与学术、运营团队共同完成项目愿景共创、主题故事线确定、环节情绪设计。产品创意包装：基于用户洞察，参与设计「护照集章」「徽章交换」「寻宝游戏」等互动机制，让学术活动游戏化。运营成果：活动报名250+人，综合NPS达41.62%（远超行业基准），用户体验评分4.44/5。",
      },
      {
        title: "独立环节操盘：教练论坛全案策划与执行",
        content: "深度用户洞察：访谈12位教练，识别学科老师与职务老师的不同需求。全案策划：设定环节目标（0事故+教练NPS≥25%）；设计用户体验地图，预设情绪曲线；创新采用「小组共创+海报输出」形式。内容与物料统筹：设计破冰框架、问题库、海报模板、感谢卡文案；完成平面图与动线规划，统筹28项物料。风险与交付管理：识别7类风险，制定15条应对措施；现场统筹2名志愿者+4名校园代表，引导36位教练完成全流程，0事故、0延误。",
      },
    ],
    values: [
      { icon: "📊", text: "运营成果：活动报名250+人，综合NPS 41.62%，用户体验评分4.44/5" },
      { icon: "📁", text: "独立交付：完成教练论坛从0到1全案策划与执行，服务36位教练" },
      { icon: "🎤", text: "用户口碑：学生「这是我最开心的一次比赛！」教练「论坛形式新颖，真的解决了我的困惑」" },
      { icon: "🧩", text: "创新机制复用：「徽章交换」「寻宝游戏」被其他活动借鉴，成为标准社交模块" },
    ],
  },
];

// 项目卡片组件
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <AnimatedSection delay={index * 0.1}>
      <div id={project.id} className="mb-20">
        {/* 项目封面 */}
        <div className="bg-gradient-to-br from-[#2D4A3E] to-[#3D4F6F] rounded-2xl p-8 lg:p-12 text-white mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <project.icon className="w-6 h-6" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/20 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-2" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
                {project.title}
              </h2>
              <p className="text-xl text-[#D4A574]">{project.subtitle}</p>
            </div>
          </div>
        </div>

        {/* 项目详情 */}
        <div className="flex flex-col gap-6">
          {/* 背景挑战 */}
          <div className="bg-white border border-[#E8E4DD] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#2D4A3E] mb-4">{project.challenge.title}</h3>
            <ul className="space-y-3">
              {project.challenge.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[#6B6B6B] text-sm leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A574] mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 行动与成果 */}
          <div className="bg-white border border-[#E8E4DD] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#2D4A3E] mb-4">我的行动与成果</h3>
            <div className="space-y-4">
              {project.actions.map((action, i) => (
                <div key={i} className="border-l-2 border-[#D4A574] pl-4">
                  <h4 className="font-medium text-[#2D4A3E] mb-1 text-sm">{action.title}</h4>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">{action.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 价值证明 */}
          <div className="bg-[#F5F1EA] border border-[#E8E4DD] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#2D4A3E] mb-6">价值证明</h3>
            <div className="space-y-4">
              {project.values.map((value, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 bg-white rounded-lg p-4"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-2xl">{value.icon}</span>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{value.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

// 主页面
export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1EA]">
      <Navbar />

      {/* 页面标题 */}
      <div className="pt-32 pb-12 text-center">
        <h1 className="text-4xl font-bold text-[#2D4A3E] mb-4" style={{ fontFamily: 'var(--font-noto-serif-sc)' }}>
          项目案例
        </h1>
        <p className="text-[#6B6B6B] max-w-[600px] mx-auto px-6">
          每个项目都是一个「微型展览」，展示从问题定义到价值交付的完整思考过程
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pb-20">
        {/* 项目列表 */}
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}

        {/* CTA */}
        <AnimatedSection delay={0.3}>
          <div className="mt-16 text-center">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4A574] text-white rounded-lg hover:bg-[#c49a6a] transition-colors"
            >
              查看研究洞察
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
