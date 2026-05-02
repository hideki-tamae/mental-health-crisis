"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";

const linksResources = [
  "OECD精神医療報告書",
  "日本厚生労働省統計",
  "WHO自殺予防ガイドライン"
];

const linksProjects = [
  { name: "ACEsビジネスランキング", url: "https://aces-ranking.vercel.app" },
  { name: "Borderlessコホート分析", url: "https://borderless-dashboard.vercel.app" },
  { name: "World Population Matrix", url: "https://world-population-matrix.vercel.app" },
  { name: "事業計画", url: "https://tinyteamai-8r8mfnf4.manus.space" }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

// 型を明示することでTypeScriptの推論エラー(Failed to type check)を完全に防ぐ
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800 bg-slate-900/80 backdrop-blur-xl overflow-hidden mt-12 pb-8">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10 relative z-10">

        {/* Top Copyright Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-sm font-bold tracking-widest text-slate-500 uppercase">
            2026 RE-VERSE CIVILIZATION
          </span>
        </motion.div>

        {/* 3 Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20"
        >
          {/* Left Column: Resources */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-4">参考資料</h4>
            <ul className="space-y-4">
              {linksResources.map((item, idx) => (
                <li key={idx}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5, color: "#cbd5e1" }}
                    className="text-slate-400 hover:text-slate-300 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Center Column: Projects */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-4">関連プロジェクト</h4>
            <ul className="space-y-4">
              {linksProjects.map((project, idx) => (
                <li key={idx}>
                  <motion.a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    whileHover={{ x: 5, color: "#6ee7b7" }}
                    className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center gap-2 group"
                  >
                    <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    {project.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Care Capitalism */}
          <motion.div variants={itemVariants} className="space-y-6 glass rounded-2xl p-6 bg-slate-800/20 border-slate-700/50">
            <h4 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Care Capitalism
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed font-medium">
              既得権益をバイパスして人の回復を価値化する新しい経済システム。
            </p>
            {/* buttonをaタグに変更し、noteメンバーシップの公開URLへの導線を確保 */}
            <motion.a
              href="https://note.com/liberalarts_ai/membership"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 group relative px-6 py-3 bg-slate-100 text-slate-900 rounded-xl font-bold text-sm overflow-hidden flex items-center gap-2 w-full justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-shadow"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 transition-colors group-hover:text-slate-900">詳細を見る</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform group-hover:text-slate-900" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-200">© 2026 ACES CARE HUB JAPAN ALL RIGHTS RESERVED.</span>
          </div>
          <p className="text-slate-500 font-medium italic">
            Made with care for those who need healing.
          </p>
        </motion.div>

      </div>
    </footer>
  );
}