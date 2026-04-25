"use client";

import { motion } from "framer-motion";
import { Brain, Search, XCircle, CheckCircle, Lightbulb, Target } from "lucide-react";

const citizensPsychology = [
  {
    title: "「患者化」による自我防衛",
    desc: "「あの人は患者」と定義することで、「自分は正常」という虚偽を維持"
  },
  {
    title: "対象喪失の恐怖",
    desc: "「患者」の存在が消えると、自分のアイデンティティが揺らぐ"
  },
  {
    title: "労働市場への恐怖",
    desc: "精神科病院という雇用が失われることによる経済不安"
  },
  {
    title: "変化への抵抗",
    desc: "「共生」への転換は、自分の生活も変わることを意味する（脅威）"
  }
];

const systemReinforcement = [
  {
    title: "医療制度の構造",
    desc: "診療報酬が「入院」を優遇 → 隔離が「合理的」に見える"
  },
  {
    title: "教育システム",
    desc: "「正常/異常」の二項対立が教育の基軸 → 心理的に内在化"
  },
  {
    title: "メディアと言説",
    desc: "「患者」の描かれ方が常にネガティブ → ステレオタイプの強化"
  },
  {
    title: "地域経済",
    desc: "精神科病院が最大雇用主 → 改革への利益相反が強い"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const leftVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const rightVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Section5TrueReason() {
  return (
    <section className="py-24 px-6 relative bg-slate-900 border-t border-slate-800">
      
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 relative">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-sm font-bold text-indigo-200 uppercase tracking-widest">Phase 05</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-50 leading-[1.2]">
            第5段階：真の問題<br className="hidden md:block" />
            「市民はなぜシステムを受け入れているのか」
          </h2>
        </motion.div>

        {/* Core Insight Indigo Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-20 p-8 md:p-10 rounded-3xl bg-indigo-900/30 border border-indigo-500/30 glass flex items-start gap-6"
        >
          <Search className="w-10 h-10 text-indigo-400 shrink-0 mt-1 hidden md:block" />
          <div>
            <p className="text-xl md:text-2xl font-bold text-slate-100 leading-relaxed">
              日本の精神医療危機の根本は、<br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">「市民全体の無意識的合意」</span>です。
            </p>
            <p className="text-lg text-slate-300 mt-4 leading-relaxed font-medium">
              既得権益層だけが問題ではなく、社会全体が「患者の隔離」によって得られる安心感を、他のどの方法よりも強力だと感じているから。
            </p>
          </div>
        </motion.div>

        {/* Dual Columns */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          
          {/* LEFT: Citizen Psychology */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-indigo-500/30">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-indigo-50">市民が「隔離」を支持する心理</h3>
            </div>
            
            {citizensPsychology.map((item, i) => (
              <motion.div 
                key={i}
                variants={leftVariants}
                className="glass rounded-2xl p-6 border-l-4 border-l-indigo-500 hover:bg-indigo-900/10 transition-colors bg-slate-900/60"
              >
                <h4 className="text-lg font-bold text-indigo-200 mb-2">{item.title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT: System Reinforcement */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-purple-500/30">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-purple-50">社会システムレベルの相互強化</h3>
            </div>
            
            {systemReinforcement.map((item, i) => (
              <motion.div 
                key={i}
                variants={rightVariants}
                className="glass rounded-2xl p-6 border-l-4 border-l-purple-500 hover:bg-purple-900/10 transition-colors bg-slate-900/60"
              >
                <h4 className="text-lg font-bold text-purple-200 mb-2">{item.title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Purple Core Concept Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 p-px rounded-3xl bg-gradient-to-r from-purple-500/50 via-fuchsia-500/50 to-pink-500/50 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-purple-500/10 blur-2xl" />
          <div className="bg-slate-950/90 backdrop-blur-xl rounded-[23px] p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-16 h-16 shrink-0 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <Lightbulb className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-purple-400 tracking-widest uppercase mb-2">Care Capitalismの本質</h3>
              <p className="text-lg md:text-xl font-bold text-slate-100 leading-relaxed">
                この問題を解決するには、「既得権益を倒す」のではなく、<br className="hidden md:block" />
                <span className="text-purple-300 block mt-2 font-black text-xl md:text-2xl">
                  「市民全員にとって、共生から得られる幸福度が、隔離から得られる安心感を上回る」
                </span>
                ことを証明・体験させることです。
              </p>
            </div>
          </div>
        </motion.div>

        {/* Comparison Approach */}
        <div className="grid md:grid-cols-2 gap-6 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass border border-slate-800 bg-slate-900/60"
          >
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="w-6 h-6 text-rose-400" />
              <h4 className="text-xl font-bold text-slate-200">従来のアプローチ</h4>
            </div>
            <p className="text-slate-50 font-bold mb-4">「患者を解放せよ」と訴える</p>
            <div className="p-4 bg-rose-500/10 rounded-xl border border-rose-500/20">
              <span className="text-xs font-bold text-rose-400 block mb-1 uppercase tracking-wider">結果</span>
              <p className="text-rose-200 text-sm">市民が脅威を感じる（自分のアイデンティティが揺らぐ）</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass border border-indigo-500/30 bg-indigo-900/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-indigo-400" />
              <h4 className="text-xl font-bold text-white">Care Capitalismのアプローチ</h4>
            </div>
            <p className="text-slate-50 font-bold mb-4">「みんなが幸せになる経済」を実装</p>
            <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
              <span className="text-xs font-bold text-indigo-400 block mb-1 uppercase tracking-wider">結果</span>
              <p className="text-indigo-200 text-sm">自然と人々が参加したくなる（新しい利益構造）</p>
            </div>
          </motion.div>
        </div>

        {/* CONCLUSION Indigo Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-14 rounded-[2.5rem] bg-indigo-600 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-800 opacity-80" />
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-purple-500/40 blur-[100px] rounded-full" />
          
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-indigo-200 tracking-widest uppercase mb-6">結 論</h3>
            <p className="text-2xl md:text-4xl font-bold text-white leading-relaxed mb-10 text-shadow-lg font-sans">
              日本の精神医療危機は、「医療システムの問題」<br className="hidden md:block" />
              だけではなく、<br className="hidden md:block" />
              <span className="text-indigo-200 font-extrabold">「市民全体の心理構造の問題」</span>です。
            </p>
            <div className="w-24 h-1 bg-indigo-400/50 mx-auto my-8 rounded-full" />
            <p className="text-xl text-indigo-100 leading-relaxed max-w-3xl mx-auto">
              Care Capitalismは、その心理構造を<strong className="text-white">「共生経済」</strong>という新しい利益構造に再プログラムするツールです。つまり、倫理的でありながら同時に経済的に優位な世界への転換です。
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
