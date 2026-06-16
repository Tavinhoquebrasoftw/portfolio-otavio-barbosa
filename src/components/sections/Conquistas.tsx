"use client";

import { motion } from "framer-motion";
import { 
  Trophy, 
  Award, 
  TrendingUp, 
  Clock, 
  Shield, 
  Users
} from "lucide-react";

export default function Conquistas() {
  const achievements = [
    {
      icon: Shield,
      title: "Projeto de Rastreabilidade",
      description: "Implementação de rastreabilidade completa de lotes, aumentando segurança operacional e eficiência em recalls.",
      impact: "+40%",
      impactLabel: "Eficiência em Recalls",
      tags: ["Supply Chain", "Qualidade", "Segurança"]
    },
    {
      icon: Clock,
      title: "Eficiência Processual",
      description: "Redução do prazo médio de recuperação de débitos de 60 para 30 dias.",
      impact: "-50%",
      impactLabel: "Tempo de Recuperação",
      tags: ["Financeiro", "Processos", "Resultados"]
    },
    {
      icon: TrendingUp,
      title: "Redução de Custos Logísticos",
      description: "Otimização da cadeia de suprimentos resultando em economia significativa nos custos operacionais.",
      impact: "-15%",
      impactLabel: "Custo Total",
      tags: ["Logística", "Otimização", "Economia"]
    },
    {
      icon: Users,
      title: "Liderança de Equipe",
      description: "Gestão e desenvolvimento de equipes multidisciplinares com foco em alta performance e resultados.",
      impact: "50+",
      impactLabel: "Colaboradores Liderados",
      tags: ["Liderança", "Gestão", "Desenvolvimento"]
    }
  ];

  return (
    <section className="relative py-32 px-4 sm:px-8 overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-10" />
      
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/3 right-10 w-2 h-2 bg-emerald-400/50 rounded-full blur-[2px] animate-pulse" />
      <div className="absolute bottom-1/4 left-10 w-3 h-3 bg-emerald-400/50 rounded-full blur-[2px] animate-pulse delay-700" />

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
              Conquistas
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
          Resultados tangíveis que transformaram operações e geraram valor significativo para as organizações.
        </motion.p>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-gradient-to-br from-emerald-500/10 to-zinc-900/90 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <item.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  
                  {/* Impact Badge */}
                  <div className="text-right">
                    <div className="text-2xl font-bold text-emerald-400">
                      {item.impact}
                    </div>
                    <div className="text-xs text-zinc-500 font-light">{item.impactLabel}</div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors tracking-tight">
                  {item.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-4 font-light">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-light"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Decorative Line */}
                <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Achievement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-emerald-500/10 via-blue-500/5 to-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center border-2 border-emerald-400/40">
                <Trophy className="w-8 h-8 text-emerald-400" />
              </div>
            </div>
            
            <div className="flex-1 text-center lg:text-left">
              <h4 className="text-xl font-bold text-white mb-2 tracking-tight">
                Destaque em Performance
              </h4>
              <p className="text-zinc-400 font-light">
                Reconhecido por entregar resultados consistentes e transformar operações com soluções inovadoras.
              </p>
            </div>

            <div className="flex items-center gap-8">
              {[
                { value: "98%", label: "Satisfação" },
                { value: "50+", label: "Projetos" },
                { value: "20+", label: "Prêmios" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">{stat.value}</div>
                  <div className="text-xs text-zinc-500 font-light">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-16 h-px w-full max-w-2xl mx-auto bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
        />
      </div>
    </section>
  );
}