"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Sobre() {
  return (
    <section id="sobre" className="relative py-32 px-4 sm:px-8 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-10" />
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header with decorative line */}
        <div className="flex items-center gap-6 mb-16">
          <div className="h-px w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold"
          >
            <span className="text-white">
              Sobre Mim
            </span>
          </motion.h2>
          <div className="h-px flex-1 bg-gradient-to-l from-emerald-500/30 to-transparent" />
        </div>

        {/* Badge - Especialista Sênior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-3 bg-emerald-500/20 backdrop-blur-sm border-2 border-emerald-400/40 px-6 py-3 rounded-full text-base sm:text-lg text-emerald-300 mb-8 shadow-lg shadow-emerald-500/20"
        >
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
          <span className="font-semibold">Especialista Sênior em Supply Chain</span>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed">
              Profissional com mais de <span className="text-emerald-400 font-semibold">duas décadas</span> de experiência em 
              <span className="text-emerald-400 font-semibold"> logística</span>, 
              <span className="text-emerald-400 font-semibold"> supply chain</span>, 
              gestão operacional e liderança de equipes de alta performance.
            </p>

            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed">
              Possui <span className="text-emerald-400 font-semibold">MBA em Supply Chain Management</span> e graduação em 
              <span className="text-emerald-400 font-semibold"> Gestão Financeira</span>, atuando em grandes operações 
              corporativas com foco em produtividade, eficiência e melhoria contínua.
            </p>

            {/* Highlight Cards */}
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              {[
                { label: "Especialização", value: "Supply Chain & Logística", color: "emerald" },
                { label: "Formação", value: "MBA + Gestão Financeira", color: "emerald" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`p-4 rounded-xl border border-${item.color}-500/20 bg-${item.color}-500/5 backdrop-blur-sm`}
                >
                  <p className={`text-sm text-${item.color}-400 font-medium`}>{item.label}</p>
                  <p className="text-white font-semibold">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Stats or Quote */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Experience Card */}
            <div className="relative bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-emerald-500/20 rounded-full blur-xl" />
              <div className="text-6xl font-bold text-emerald-400 mb-2">20+</div>
              <p className="text-zinc-300 text-lg">Anos transformando</p>
              <p className="text-white font-semibold text-lg">cadeias de suprimentos</p>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-3 text-sm text-zinc-400">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Disponível para novos desafios</span>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "Excelência", icon: "⭐" },
                { value: "Inovação", icon: "🚀" },
                { value: "Resultados", icon: "🎯" },
                { value: "Liderança", icon: "👥" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:border-emerald-500/30 transition-colors"
                >
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <p className="text-sm text-zinc-300 font-medium">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
        />
      </div>
    </section>
  );
}