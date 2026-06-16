"use client";

import { motion } from "framer-motion";
import { 
  Package, 
  Truck, 
  Warehouse, 
  Database, 
  Users, 
  Target, 
  BarChart3, 
  RefreshCw,
  Crown,
  TrendingUp,
  Brain,
  Gauge,
  Grid,
  Layers,
  Award
} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      name: "Supply Chain & Logística",
      icon: Truck,
      skills: [
        "Supply Chain Management",
        "Logística Integrada",
        "Distribuição",
        "Transportes"
      ]
    },
    {
      name: "Sistemas & Tecnologia",
      icon: Database,
      skills: [
        "WMS",
        "ERP (SAP, Oracle)",
        "Power BI",
        "Automação de Processos"
      ]
    },
    {
      name: "Gestão & Liderança",
      icon: Crown,
      skills: [
        "Gestão de Equipes",
        "Planejamento Estratégico",
        "Gestão de Pessoas",
        "Liderança"
      ]
    },
    {
      name: "Análise & Resultados",
      icon: BarChart3,
      skills: [
        "KPIs e Métricas",
        "Análise de Dados",
        "Melhoria Contínua",
        "Gestão de Estoque"
      ]
    }
  ];

  const allSkills = [
    { name: "Supply Chain", category: "logistics", icon: Package },
    { name: "Logística", category: "logistics", icon: Truck },
    { name: "WMS", category: "technology", icon: Warehouse },
    { name: "ERP (SAP)", category: "technology", icon: Database },
    { name: "Gestão de Estoque", category: "management", icon: Layers },
    { name: "Liderança", category: "management", icon: Crown },
    { name: "Gestão de Pessoas", category: "management", icon: Users },
    { name: "Planejamento Estratégico", category: "management", icon: Target },
    { name: "KPIs", category: "analysis", icon: Gauge },
    { name: "Melhoria Contínua", category: "analysis", icon: RefreshCw },
    { name: "Power BI", category: "technology", icon: TrendingUp },
    { name: "Gestão de Projetos", category: "management", icon: Grid }
  ];

  return (
    <section className="relative py-32 px-4 sm:px-8 overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-10" />
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-6 mb-6"
        >
          <div className="h-px w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="text-white">
              Competências
            </span>
          </h2>
          <div className="h-px flex-1 bg-gradient-to-l from-emerald-500/30 to-transparent" />
        </motion.div>

        {/* Badge - Especialista Sênior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-3 bg-emerald-500/20 backdrop-blur-sm border-2 border-emerald-400/40 px-6 py-3 rounded-full text-base sm:text-lg text-emerald-300 mb-8 shadow-lg shadow-emerald-500/20"
        >
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
          <span className="font-semibold tracking-wide">Especialista Sênior em Supply Chain</span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-lg mb-12 max-w-2xl font-light"
        >
          Conjunto de habilidades técnicas e gerenciais desenvolvidas ao longo de 20+ anos de experiência.
        </motion.p>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-gradient-to-br from-emerald-500/5 to-zinc-900/90 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5"
            >
              <div className="inline-flex p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 mb-4">
                <category.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-white font-semibold mb-3 tracking-tight">{category.name}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                    className="text-sm text-zinc-400 flex items-center gap-2 font-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Skills Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Brain className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-white tracking-tight">Nuvem de Habilidades</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {allSkills.map((skill, index) => {
              const colors = {
                logistics: "emerald",
                technology: "emerald",
                management: "emerald",
                analysis: "emerald"
              };
              const color = colors[skill.category as keyof typeof colors] || "emerald";
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.05 }}
                  className="group relative px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 cursor-default"
                >
                  <div className="flex items-center gap-2">
                    <skill.icon className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-sm text-zinc-300 group-hover:text-white transition-colors font-light">
                      {skill.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "20+", label: "Anos de Experiência" },
            { value: "12+", label: "Sistemas ERP" },
            { value: "50+", label: "Projetos Liderados" },
            { value: "100+", label: "Colaboradores" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="text-2xl font-bold text-emerald-400">
                {stat.value}
              </div>
              <p className="text-xs text-zinc-500 mt-1 font-light">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
        />
      </div>
    </section>
  );
}