"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, ChevronRight, AlertTriangle, Lightbulb } from "lucide-react";

const citizensReasons = [
  {
    title: "スティグマによる安心感",
    probability: "85%確実",
    desc: "「患者」を隔離することで「自分は正常」という確信が得られる",
  },
  {
    title: "社会的ヒエラルキーの維持",
    probability: "80%確実",
    desc: "「異常者」の存在が「正常者」のアイデンティティを強化",
  },
  {
    title: "地域経済への依存",
    probability: "75%確実",
    desc: "精神科病院が地域最大雇用主 → 改革を求めにくい",
  },
  {
    title: "心理的防衛",
    probability: "90%確実",
    desc: "「自分も患者化されるかもしれない」恐怖から目をそらす",
  }
];

const vestedInterests = [
  {
    role: "精神科病院経営者",
    desc: "長期入院患者 = 安定収益",
  },
  {
    role: "向精神薬メーカー",
    desc: "診断患者数増加 → 売上増加",
  },
  {
    role: "医師（既得権益層）",
    desc: "新治療法を学ぶ動機なし",
  },
  {
    role: "自治体・政治家",
    desc: "改革による失業 → 選挙での失点を恐れる",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemLeftVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const itemRightVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Section3WhyNoChange() {
  return (
    <section className="py-24 px-6 relative bg-slate-950 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-sm font-bold text-cyan-200 uppercase tracking-widest">Phase 03</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-50 mb-6">
            第3段階：なぜ「答え」が<br className="md:hidden" />あるのに動かないのか？
          </h2>
        </motion.div>

        {/* Core Premise Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto glass rounded-2xl p-8 mb-16 border-l-4 border-l-slate-400 bg-slate-900/80"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-slate-400 shrink-0 mt-1" />
            <div>
              <p className="text-xl md:text-2xl font-bold text-slate-100 mb-4 leading-relaxed">
                患者の隔離は既得権益層の陰謀ではなく、社会全体の無意識的合意
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300 font-medium bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                <span className="text-slate-500">事実度評価：</span>
                既得権益の存在<span className="text-slate-100">（95%）</span>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                その意図的阻害<span className="text-slate-100">（70%）</span>
                <ChevronRight className="w-4 h-4 text-slate-600" />
                それが「主因」<span className="text-rose-400">（40-50%）</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dual Columns */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* LEFT: Citizens (Blue) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-cyan-500/30">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-cyan-50">市民が「隔離」を支持する理由</h3>
            </div>
            
            {citizensReasons.map((item, i) => (
              <motion.div 
                key={i}
                variants={itemLeftVariants}
                className="glass rounded-2xl p-6 border-l-4 border-l-cyan-500 hover:bg-cyan-900/10 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold text-cyan-100">{item.title}</h4>
                  <span className="text-xs font-bold px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">
                    {item.probability}
                  </span>
                </div>
                <p className="text-slate-300 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT: Vested Interests (Red) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-rose-500/30">
              <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-rose-50">既得権益層が「隔離」から得るもの</h3>
            </div>
            
            {vestedInterests.map((item, i) => (
              <motion.div 
                key={i}
                variants={itemRightVariants}
                className="glass rounded-2xl p-6 border-l-4 border-l-rose-500 hover:bg-rose-900/10 transition-colors"
              >
                <h4 className="text-lg font-bold text-rose-100 mb-2">{item.role}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Purple Core Insight Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="p-1 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-600 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-purple-500/20 blur-2xl font-black mix-blend-overlay" />
          <div className="bg-slate-950 rounded-[22px] p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
            <div className="w-16 h-16 shrink-0 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <Lightbulb className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-purple-400 tracking-widest uppercase mb-2">本質的な問題</h3>
              <p className="text-xl md:text-2xl font-bold text-slate-100 leading-relaxed mb-6">
                Care Capitalismは「既得権益をバイパス」するのではなく、<br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                  「市民の利益構造を変える」ツール。
                </span>
              </p>
              <p className="text-slate-300 font-medium">
                すなわち、「隔離」から得ていた安心感を、<br className="hidden md:block" />
                「共生」から得られるように設計すること。
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
