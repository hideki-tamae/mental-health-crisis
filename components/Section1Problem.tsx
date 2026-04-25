"use client";

import { motion } from "framer-motion";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { AlertTriangle, Clock, Users } from "lucide-react";

// Data
const suicideData = [
  { year: "2015", rate: 20.3 },
  { year: "2016", rate: 20.0 },
  { year: "2017", rate: 20.2 },
  { year: "2018", rate: 20.1 },
  { year: "2019", rate: 20.1 },
  { year: "2020", rate: 20.5 },
  { year: "2021", rate: 20.9 },
  { year: "2022", rate: 21.0 },
  { year: "2023", rate: 21.2 },
];

const bedsData = [
  { country: "フランス", beds: 52 },
  { country: "ドイツ", beds: 55 },
  { country: "OECD平均", beds: 60 },
  { country: "ハンガリー", beds: 68 },
  { country: "オーストリア", beds: 70 },
  { country: "日本", beds: 256.5 },
];

// Variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Section1Problem() {
  return (
    <section className="py-24 px-6 relative bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-sm font-bold text-rose-200 uppercase tracking-widest">Phase 01</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-50">
            第1段階：問題の可視化
          </h2>
        </motion.div>

        {/* Charts Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {/* Chart 1 */}
          <motion.div variants={itemVariants} className="glass rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-rose-300 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            <h3 className="text-xl font-bold text-slate-100 mb-2">日本の自殺率（10万人当たり）</h3>
            <p className="text-slate-400 mb-6 text-sm">2015年から2023年の推移</p>
            
            <div className="h-64 w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={suicideData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} domain={[19, 22]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#fb7185' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="rate" 
                    stroke="#f43f5e" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRate)" 
                    activeDot={{ r: 6, fill: '#f43f5e', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-slate-300 text-sm font-medium leading-relaxed">
                G7中で最高。毎日58人が自殺（11分に1人）
              </p>
            </div>
          </motion.div>

          {/* Chart 2 */}
          <motion.div variants={itemVariants} className="glass rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-indigo-300 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            <h3 className="text-xl font-bold text-slate-100 mb-2">精神病床数の国際比較</h3>
            <p className="text-slate-400 mb-6 text-sm">人口10万当たりの病床数</p>
            
            <div className="h-64 w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bedsData} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                  <XAxis type="number" stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="country" type="category" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip 
                    cursor={{ fill: '#334155', opacity: 0.4 }}
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#818cf8' }}
                  />
                  <Bar dataKey="beds" radius={[0, 4, 4, 0]}>
                    {
                      bedsData.map((entry, index) => (
                        <cell key={`cell-${index}`} fill={entry.country === '日本' ? '#4f46e5' : entry.country === 'OECD平均' ? '#64748b' : '#818cf8'} />
                      ))
                    }
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-slate-300 text-sm font-medium leading-relaxed">
                日本はOECD平均の4倍以上。「世界最大の精神病院国家」
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* 3 Statistics Boxes */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {/* Stat 1 */}
          <motion.div variants={itemVariants} className="relative p-px rounded-2xl bg-gradient-to-br from-rose-500 via-slate-800 to-slate-800 overflow-hidden group">
            <div className="absolute inset-0 bg-rose-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="h-full rounded-[15px] bg-slate-900 p-6 flex flex-col items-center text-center relative z-10">
              <Clock className="w-8 h-8 text-rose-400 mb-4" />
              <h4 className="text-4xl font-black text-slate-50 mb-2">270日</h4>
              <p className="text-rose-400 font-bold mb-1 border-b border-rose-500/30 pb-1">日本の平均入院日数</p>
              <p className="text-slate-400 text-sm mt-2">OECD平均：30日（9倍）</p>
            </div>
          </motion.div>

          {/* Stat 2 */}
          <motion.div variants={itemVariants} className="relative p-px rounded-2xl bg-gradient-to-br from-amber-500 via-slate-800 to-slate-800 overflow-hidden group">
            <div className="absolute inset-0 bg-amber-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="h-full rounded-[15px] bg-slate-900 p-6 flex flex-col items-center text-center relative z-10">
              <Users className="w-8 h-8 text-amber-400 mb-4" />
              <h4 className="text-4xl font-black text-slate-50 mb-2">256.5床</h4>
              <p className="text-amber-400 font-bold mb-1 border-b border-amber-500/30 pb-1">人口10万当たりの精神病床</p>
              <p className="text-slate-400 text-sm mt-2">OECD平均：60床</p>
            </div>
          </motion.div>

          {/* Stat 3 */}
          <motion.div variants={itemVariants} className="relative p-px rounded-2xl bg-gradient-to-br from-indigo-500 via-slate-800 to-slate-800 overflow-hidden group">
            <div className="absolute inset-0 bg-indigo-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="h-full rounded-[15px] bg-slate-900 p-6 flex flex-col items-center text-center relative z-10">
              <AlertTriangle className="w-8 h-8 text-indigo-400 mb-4" />
              <h4 className="text-4xl font-black text-slate-50 mb-2">529人</h4>
              <p className="text-indigo-400 font-bold mb-1 border-b border-indigo-500/30 pb-1">2024年の学生自殺</p>
              <p className="text-slate-400 text-sm mt-2">統計開始以来最多</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Why this is a problem section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800/50 rounded-full blur-3xl" />
          
          <h3 className="text-2xl md:text-3xl font-bold text-slate-50 mb-8 flex items-center gap-4 relative z-10">
            <span className="p-3 bg-slate-800 rounded-xl text-slate-300">
              <AlertTriangle className="w-6 h-6" />
            </span>
            なぜこれが問題なのか？
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {[
              "長期入院による社会復帰困難化",
              "患者の隔離による生活の質低下",
              "医療費増加と国家経済への負担",
              "地域精神医療の発展阻害"
            ].map((reason, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/50 transition-colors hover:bg-slate-800/50 hover:border-slate-700">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-slate-400 font-bold text-sm">
                  {i + 1}
                </div>
                <p className="text-slate-200 mt-1 font-medium">{reason}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
