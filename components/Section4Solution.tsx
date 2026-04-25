"use client";

import { motion, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { Brain, Landmark, BookOpen, HeartHandshake, CheckCircle2, BrainCircuit, Activity, Heart, Coins, TrendingUp, RefreshCw, Book, Globe, Target } from "lucide-react";
import React, { useRef, useEffect, useState } from "react";

// Reusable 3D Tilt Card
function Card3D({ children, className }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`glass rounded-3xl p-8 transition-colors duration-500 hover:bg-slate-800/80 cursor-default relative overflow-hidden group ${className || ""}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

// Simple Animated Counter
function AnimatedCounter({ from, to, duration = 2 }: { from: number, to: number, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (node) {
      const controls = animate(from, to, {
        duration,
        onUpdate(value) {
          node.textContent = value.toFixed(0);
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration]);

  return <span ref={nodeRef} />;
}

const pillars = [
  {
    icon: Brain,
    title: "神経生物学的根拠",
    items: [
      { ItemIcon: BrainCircuit, text: "ポリヴェーガル理論：社会的共生は神経系の安定化" },
      { ItemIcon: Activity, text: "隔離は「危機反応」を永続化する" },
      { ItemIcon: Heart, text: "信頼関係の再構築が回復の鍵" }
    ],
    color: "from-emerald-400 to-teal-400"
  },
  {
    icon: Landmark,
    title: "経済的実装",
    items: [
      { ItemIcon: Coins, text: "ケアワーカーの価値化（現在過小評価）" },
      { ItemIcon: TrendingUp, text: "社会的価値の数値化（Social ROI）" },
      { ItemIcon: RefreshCw, text: "患者から「市民」への転換" }
    ],
    color: "from-teal-400 to-cyan-400"
  },
  {
    icon: BookOpen,
    title: "哲学的基盤",
    items: [
      { ItemIcon: Book, text: "Frankl：「意味の追求」が回復へ" },
      { ItemIcon: Globe, text: "Shibusawa：「道徳」と「経済」の統一" },
      { ItemIcon: Target, text: "「利他性」が最大利益を生む" }
    ],
    color: "from-cyan-400 to-emerald-400"
  }
];

const strategies = [
  {
    title: "予防的ケア経済圏の構築",
    desc: "ACEs、トラウマ、隔離予防への先制投資",
  },
  {
    title: "ケアワーカーの報酬革新",
    desc: "現在：過小評価（賃金）→ 将来：社会的価値の還元",
  },
  {
    title: "地域共生型システムへの転換",
    desc: "隔離 → 統合 → 共生経済（地域が活性化）",
  },
  {
    title: "市民の「利益構造」の再定義",
    desc: "「患者の隔離」から得ていた安心感 → 「全員参加」から得られる幸福度へ",
  }
];

export default function Section4Solution() {
  return (
    <section className="py-24 px-6 relative bg-slate-950 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-bold text-emerald-200 uppercase tracking-widest">Phase 04</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-50 mb-6">
            第4段階：解決策<br className="md:hidden" />「Care Capitalism」
          </h2>
        </motion.div>

        {/* Core Definition Gradient Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 p-px rounded-[2rem] bg-gradient-to-r from-emerald-500/50 via-teal-500/50 to-cyan-500/50 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-emerald-500/10 blur-xl" />
          <div className="bg-slate-900/90 backdrop-blur-xl rounded-[31px] p-8 md:p-12 relative z-10">
            <h3 className="text-xl md:text-2xl font-bold text-emerald-400 mb-4">Care Capitalismとは？</h3>
            <p className="text-2xl md:text-3xl font-bold text-slate-50 leading-relaxed mb-6 font-sans">
              「ケアを価値化する経済システム」。
            </p>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              既得権益層の利益を奪うのではなく、<br className="hidden md:block" />
              すべての市民にとって「ケア（共生）から得られる<strong className="text-teal-300">幸福度</strong>」が、<br className="hidden md:block" />
              「隔離から得られる安心感」を上回る状態を作ること。
            </p>
          </div>
        </motion.div>

        {/* 3 Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-24 [perspective:1000px]">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.15, duration: 0.8, ease: "easeOut" }}
              >
                <Card3D className="h-full border border-slate-800">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-900 shadow-xl border border-slate-700/50 mb-8 relative group-hover:-translate-y-2 transition-transform duration-500">
                    <span className={`bg-gradient-to-br ${pillar.color} text-transparent bg-clip-text`}>
                      <Icon className="w-7 h-7 text-white" />
                    </span>
                  </div>
                  <h4 className={`text-2xl font-black mb-6 bg-gradient-to-r ${pillar.color} bg-clip-text text-transparent`}>
                    {pillar.title}
                  </h4>
                  <ul className="space-y-4">
                    {pillar.items.map((item, i) => {
                      const ItemIcon = item.ItemIcon;
                      return (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm md:text-base">
                          <span className="mt-0.5 shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/50 group-hover:border-teal-500/30 transition-colors shadow-sm">
                            <ItemIcon className="w-4 h-4 text-teal-400" />
                          </span>
                          <span className="leading-relaxed font-medium mt-1">{item.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </Card3D>
              </motion.div>
            );
          })}
        </div>

        {/* Implementation Strategy */}
        <div className="mb-24">
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-slate-50 mb-10 flex items-center gap-4"
          >
            <span className="p-3 rounded-xl bg-slate-800 text-teal-400">
              <CheckCircle2 className="w-6 h-6" />
            </span>
            Implementation Strategy
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-6">
            {strategies.map((strategy, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-5 p-6 rounded-2xl glass border border-slate-800 hover:border-teal-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center bg-teal-500/10 border border-teal-500/20 text-teal-400 font-bold text-xl relative overflow-hidden">
                  <AnimatedCounter from={0} to={idx + 1} duration={1 + idx * 0.2} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-100 mb-2">{strategy.title}</h4>
                  <p className="text-slate-400 leading-relaxed font-medium">{strategy.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Insight Green Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="p-1 rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 relative overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.2)]"
        >
          <div className="absolute inset-0 bg-emerald-500/20 blur-2xl font-black mix-blend-overlay" />
          <div className="bg-slate-950 rounded-[22px] p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-16 h-16 shrink-0 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
              <HeartHandshake className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-emerald-400 tracking-widest uppercase mb-2">Care Capitalismが可能な理由</h3>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
                既得権益層を「敵」と見なすのではなく、全員が「共生経済」に参加することで、
                より大きな価値を創出できることを示す。当事者のレジリエンスデータを企業に提供<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-black text-2xl md:text-3xl mt-2 block">
                  つまり、Win-Winの構造設計。
                </span>
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
