"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, Briefcase, Target, TrendingUp, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToSobre = () => {
    const sobreSection = document.getElementById("sobre");
    if (sobreSection) {
      sobreSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center px-4 sm:px-8 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-10" />
      
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Badge - Mais visível e maior */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 bg-emerald-500/20 backdrop-blur-sm border-2 border-emerald-400/40 px-6 py-3 rounded-full text-base sm:text-lg text-emerald-300 mb-8 shadow-lg shadow-emerald-500/20"
        >
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
          <span className="font-semibold">Especialista Sênior em Supply Chain</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight"
        >
          <span className="text-white">
            OTÁVIO
          </span>
          <br />
          <span className="text-white">
            BARBOSA
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl sm:text-2xl md:text-3xl text-zinc-300 mt-6 max-w-3xl mx-auto"
        >
          Transformando cadeias de suprimentos em <span className="text-emerald-400 font-semibold">vantagens competitivas</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <button
            onClick={scrollToSobre}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 rounded-full text-white font-semibold text-lg shadow-2xl shadow-emerald-600/25 hover:shadow-emerald-600/50 transition-all duration-300 hover:scale-105 hover:bg-emerald-500"
          >
            Ver Portfólio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16"
        >
          {[
            { number: "20+", label: "Anos de Experiência", icon: Briefcase },
            { number: "500+", label: "Projetos Concluídos", icon: Target },
            { number: "98%", label: "Satisfação dos Clientes", icon: TrendingUp },
            { number: "R$2B+", label: "em Economias Geradas", icon: Award },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10"
            >
              <div className="flex items-center justify-center mb-2">
                <stat.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-emerald-400">
                {stat.number}
              </div>
              <p className="text-sm text-zinc-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
        />

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={scrollToSobre}
        >
          <span className="text-xs text-zinc-500 font-light tracking-widest uppercase">
            Role para baixo
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 text-zinc-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}