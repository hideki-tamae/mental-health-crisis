"use client";

import { motion } from "framer-motion";
import { Activity, BrainCircuit, Network, Microscope } from "lucide-react";

const phases = [
  {
    phase: "Phase 1: The Somatic Bug",
    subtitle: "身体的バグの解明",
    quote: "「ケアは道徳ではない。生物学的な生存プロトコルである」",
    content: "現在の自己責任論に基づく経済システムは、人間の生理学を無視しています。精神科医ベッセル・ヴァン・デア・コーク（『身体はトラウマを記録する』）が証明したように、逆境（ACEs）は記憶ではなく、神経系への物理的なバグとして刻まれます。さらに、ステファン・W・ポージェス（『ポリヴェーガル理論』）が明らかにした通り、人間の「腹側迷走神経（他者とつながる回路）」は、生物学的な安全が担保されなければ起動しません。",
    conclusion: "精神論で人は動けません。社会インフラとして「絶対的な安全基地（Safe Haven）」を物理的・経済的に実装しない限り、個人の回復も生産性も向上しません。",
    icon: Activity,
    color: "from-blue-400 to-cyan-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    phase: "Phase 2: The Computational Error",
    subtitle: "認知の計算エラー",
    quote: "「苦痛は個人の弱さではない。システムの『予測誤差』である」",
    content: "なぜ、人は社会から孤立するのか？ ヤコブ・ホーヴィ（『The Predictive Mind』）が提唱する最先端の認知科学によれば、脳は「予測誤差を最小化する推論マシン」です。精神的苦痛とは、本人の意志の欠如ではなく、「脳の内部モデル」と「不確実な現実」との間で発生した巨大な計算エラーに過ぎません。",
    conclusion: "必要なのは「心の治療」ではなく、予測可能で透明性の高い新たな論理空間（Web3・スマートコントラクト）による、脳の推論アルゴリズムの安全なアップデートです。",
    icon: BrainCircuit,
    color: "from-cyan-400 to-teal-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20"
  },
  {
    phase: "Phase 3: The Social Architecture",
    subtitle: "社会実装への移行",
    quote: "「医療モデルから、3P（人・場所・目的）のインフラモデルへ」",
    content: "元米国立精神衛生研究所長のトーマス・インセル（『Healing』）は、現代の医療的アプローチの限界を宣告しました。彼が導き出した真の回復の条件は、生化学ではなく「People（人）, Place（場所）, Purpose（目的）」という社会的ネットワークの再構築です。",
    conclusion: "この「3P」こそが、私たちが構築するCare Capitalismの正体です。HAIS（命の家計簿）によって「PlaceとPeople」を可視化し、SOLUNAトークンによってケアの価値に「Purpose（経済的意味）」を与えます。",
    icon: Network,
    color: "from-teal-400 to-emerald-400",
    bg: "bg-teal-500/10",
    border: "border-teal-500/20"
  }
];

export default function SectionEvidence() {
  return (
    <section className="py-24 px-6 relative bg-slate-950 border-t border-slate-800 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-sm font-bold text-blue-200 uppercase tracking-widest">Scientific Evidence</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-50 leading-[1.2] mb-4">
            なぜ、今の社会システムは<br className="md:hidden" />人を救えないのか？
          </h2>
          <p className="text-xl text-blue-300 font-medium tracking-wide">
            — 次世代文明OSの科学的根拠 —<br />
            <span className="text-sm text-slate-400 font-normal uppercase tracking-widest mt-2 block">Why the Current System Fails: The Scientific Foundation of Care Capitalism</span>
          </p>
        </motion.div>

        {/* Core Philosophy Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-20 p-8 md:p-10 rounded-3xl bg-slate-900/50 border border-slate-700/50 glass flex items-start gap-6"
        >
          <Microscope className="w-10 h-10 text-blue-400 shrink-0 mt-1 hidden md:block" />
          <div>
            <p className="text-xl md:text-2xl font-bold text-slate-100 leading-relaxed">
              道徳（きれいごと）ではなく、<br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">冷徹な科学とシステム論（勝てる戦略）</span>としてケアを定義する。
            </p>
          </div>
        </motion.div>

        {/* 3 Phases Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {phases.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="glass rounded-3xl p-8 border border-slate-800 bg-slate-900/60 relative group hover:bg-slate-800/80 transition-colors flex flex-col"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 border ${item.bg} ${item.border} group-hover:scale-110 transition-transform duration-300`}>
                  <span className={`bg-gradient-to-br ${item.color} text-transparent bg-clip-text`}>
                    <Icon className="w-7 h-7 text-white" />
                  </span>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{item.phase}</h3>
                  <h4 className={`text-xl font-black bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>{item.subtitle}</h4>
                </div>

                <div className="mb-6 p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
                  <p className="text-slate-200 font-bold text-sm leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-grow">
                  {item.content}
                </p>

                <div className={`mt-auto p-4 rounded-xl ${item.bg} border ${item.border}`}>
                  <span className={`text-xs font-bold block mb-2 uppercase tracking-wider bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>結論</span>
                  <p className="text-slate-200 text-sm font-medium leading-relaxed">
                    {item.conclusion}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="p-1 rounded-[2.5rem] bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-2xl font-black mix-blend-overlay" />
          <div className="bg-slate-950 rounded-[2.4rem] p-8 md:p-14 relative z-10 text-center max-w-4xl mx-auto">
            <h3 className="text-sm font-bold text-cyan-400 tracking-widest uppercase mb-6">Integration Message</h3>
            <p className="text-xl md:text-2xl font-bold text-slate-100 leading-relaxed mb-6">
              私たちのプロジェクトは、一部の弱者を救うための慈善事業<br />
              （ボランティア）ではありません。
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              神経科学、計算論、そして精神医学の最前線が要請する<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 font-black text-2xl md:text-3xl mt-4 block leading-snug">
                「必然的な社会インフラのアップデート」<br />
                （Proof of Care）です。
              </span>
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
