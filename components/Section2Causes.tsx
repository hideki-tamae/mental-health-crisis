"use client";

import { motion } from "framer-motion";
import { Brain, Layers, Landmark, ArrowDownCircle, Info, Beaker, Briefcase, HeartPulse } from "lucide-react";
import { cn } from "../lib/utils";

const layers = [
  {
    id: "layer1",
    title: "層1：生物学的メカニズム",
    icon: Brain,
    color: "text-orange-400",
    bgIcon: "bg-orange-500/10",
    borderLeft: "border-l-orange-500",
    borderGlow: "from-orange-500/0 via-orange-500/20 to-orange-500/0",
    intro: "「精神疾患は脳の病気」というパラダイムは不完全です。",
    items: [
      { icon: HeartPulse, text: "過去30年で精神疾患の診断率は上昇したが、回復率は横ばい" },
      { icon: Beaker, text: "向精神薬の依存率が増加（退院後の社会復帰困難化）" },
      { icon: Info, text: "ポリヴェーガル理論：神経生物学的には「隔離」は回復を阻害" }
    ]
  },
  {
    id: "layer2",
    title: "層2：システム設計の失敗",
    icon: Layers,
    color: "text-amber-400",
    bgIcon: "bg-amber-500/10",
    borderLeft: "border-l-amber-500",
    borderGlow: "from-amber-500/0 via-amber-500/20 to-amber-500/0",
    intro: "日本の精神医療システムは1950年代の隔離モデルのまま",
    items: [
      { icon: HeartPulse, text: "欧米は1980年代に「脱施設化」を開始 → 日本は遅れ" },
      { icon: Info, text: "患者を「患者化」する仕組み：長期入院 → 依存 → 退院困難" },
      { icon: Briefcase, text: "医師訓練が「薬物療法と隔離」のみ" },
      { icon: Landmark, text: "予算の90%以上が入院医療に" }
    ]
  },
  {
    id: "layer3",
    title: "層3：社会経済的インセンティブ",
    icon: Landmark,
    color: "text-yellow-400",
    bgIcon: "bg-yellow-500/10",
    borderLeft: "border-l-yellow-500",
    borderGlow: "from-yellow-500/0 via-yellow-500/20 to-yellow-500/0",
    intro: "システムが変わらない理由：利益構造",
    items: [
      { icon: "💰", text: "精神科病院：長期入院患者 → 安定収益源" },
      { icon: "💰", text: "向精神薬メーカー：診断患者数 → 売上増加" },
      { icon: "💰", text: "自治体：精神科病院 → 地域最大雇用主" },
      { icon: "💰", text: "医師：既得権益で新治療法学ぶ動機なし" }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Section2Causes() {
  return (
    <section className="py-24 px-6 relative bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-sm font-bold text-amber-200 uppercase tracking-widest">Phase 02</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-50">
            第2段階：根本原因は何か？
          </h2>
        </motion.div>

        <div className="space-y-8 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 md:left-10 top-0 bottom-0 w-px bg-slate-800 hidden md:block" />

          {layers.map((layer, index) => {
            const Icon = layer.icon;
            
            return (
              <motion.div 
                key={layer.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
                className={cn(
                  "relative glass rounded-2xl md:ml-16 overflow-hidden border-l-4 border-t-0 border-r-0 border-b-0",
                  layer.borderLeft,
                  "bg-slate-900/60"
                )}
              >
                {/* Visual Connector */}
                <div className="absolute top-10 -left-[4.5rem] w-8 h-px bg-slate-800 hidden md:block" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r opacity-50" style={{ backgroundImage: `var(--tw-gradient-stops)` }} />
                
                <div className="p-8 md:p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div 
                      variants={itemVariants}
                      className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", layer.bgIcon)}
                    >
                      <Icon className={cn("w-7 h-7", layer.color)} />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <h3 className={cn("text-2xl font-bold mb-1", layer.color)}>{layer.title}</h3>
                      <p className="text-slate-300 font-medium">{layer.intro}</p>
                    </motion.div>
                  </div>
                  
                  <div className="grid gap-4 mt-8 ml-0 md:ml-18">
                    {layer.items.map((item, i) => (
                      <motion.div 
                        key={i} 
                        variants={itemVariants}
                        className="flex items-start gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 hover:bg-slate-800/50 transition-colors"
                      >
                        <div className="mt-0.5 shrink-0">
                          {typeof item.icon === "string" ? (
                            <span className="text-xl leading-none">{item.icon}</span>
                          ) : (
                            <item.icon className="w-5 h-5 text-slate-500" />
                          )}
                        </div>
                        <p className="text-slate-300 leading-relaxed">{item.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Core Insight Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 md:mt-24 p-1 md:p-px rounded-3xl bg-gradient-to-b from-indigo-500/40 via-slate-800 to-slate-900 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-indigo-500/10 blur-2xl group-hover:bg-indigo-500/20 transition-colors duration-700" />
          <div className="bg-slate-950 rounded-[23px] p-8 md:p-12 relative z-10 flex flex-col items-center text-center">
            <ArrowDownCircle className="w-10 h-10 text-indigo-400 mb-6" />
            <h3 className="text-sm font-bold text-indigo-400 tracking-widest uppercase mb-4">核心的結論</h3>
            <p className="text-xl md:text-3xl font-bold text-slate-50 leading-relaxed max-w-2xl">
              日本の精神医療危機は陰謀ではなく、<br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">3つの層の相互作用</span>です。
            </p>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-8" />
            <p className="text-lg text-slate-300">
              そして最下層にあるのは誰でもない、<br />
              <strong className="text-indigo-300 font-bold text-xl block mt-2">「市民全体の無意識的合意」</strong>
              なのです。
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
