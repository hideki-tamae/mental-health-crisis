"use client";

import { motion } from "framer-motion";
import { AlertCircle, Activity, Brain } from "lucide-react";
import { useEffect, useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Allow the top nav portion to change style slightly on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const warnings = [
    {
      icon: Activity,
      text: "11分に1人が自殺で命を落としている",
      highlightColor: "text-rose-400",
      bgHighlight: "bg-rose-500/10",
      borderHighlight: "border-rose-500/20"
    },
    {
      icon: Brain,
      text: "日本の精神病床はOECD平均の4倍",
      highlightColor: "text-indigo-400",
      bgHighlight: "bg-indigo-500/10",
      borderHighlight: "border-indigo-500/20"
    },
    {
      icon: AlertCircle,
      text: "なぜ「答え」があるのに動かないのか？",
      highlightColor: "text-amber-400",
      bgHighlight: "bg-amber-500/10",
      borderHighlight: "border-amber-500/20"
    }
  ];

  return (
    <>
      {/* Sticky Navigation / Header Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? "bg-slate-900/95 backdrop-blur-md border-slate-800 shadow-sm" 
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
            <span className="font-bold tracking-widest text-slate-100 text-sm uppercase">Initiative</span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-indigo-400 transition-colors">The Problem</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">The Causes</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">The Solution</a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-24 bg-slate-950">
        
        {/* Background Ambience */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <motion.div 
            className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-5xl mx-auto flex flex-col items-center text-center z-10"
        >
          {/* Main Title Group */}
          <div className="max-w-4xl mb-16">
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 text-slate-50 leading-[1.1] font-sans"
            >
              メンタルヘルス危機：
              <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                なぜ解決されないのか
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-medium"
            >
              世界の精神医療が失敗している根本的理由と、その解決策
            </motion.p>
          </div>

          {/* Warning Boxes */}
          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-6 w-full max-w-5xl"
          >
            {warnings.map((warning, i) => {
              const Icon = warning.icon;
              return (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className={`glass rounded-2xl p-6 md:p-8 flex flex-col items-start border-t border-slate-700/50 bg-slate-900/60 shadow-lg relative overflow-hidden group`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${warning.bgHighlight} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 z-10 ${warning.bgHighlight} border ${warning.borderHighlight}`}>
                    <Icon className={`w-6 h-6 ${warning.highlightColor}`} />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-2 leading-tight z-10">
                    {warning.text}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator Bottom */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-500 tracking-widest uppercase">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-indigo-500/50 to-transparent"
          />
        </motion.div>

      </header>
    </>
  );
}
