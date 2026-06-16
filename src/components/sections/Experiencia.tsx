"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronRight, Award, TrendingUp, Users } from "lucide-react";

export default function Experiencia() {
  const experiences = [
    {
      company: "ADM do Brasil",
      role: "Analista de Logística Sênior",
      period: "2012 - Atual",
      location: "Brasil",
      description: "Liderança em operações logísticas complexas, otimização de supply chain e gestão de equipes multidisciplinares.",
      achievements: [
        "Redução de 15% nos custos logísticos",
        "Implementação de novo sistema WMS",
        "Gestão de equipe com 50+ colaboradores"
      ],
      color: "emerald"
    },
    {
      company: "Cercred",
      role: "Coordenador de Cobrança",
      period: "2007 - 2012",
      location: "Brasil",
      description: "Coordenação de processos de cobrança, recuperação de crédito e gestão de indicadores financeiros.",
      achievements: [
        "Aumento de 30% na taxa de recuperação",
        "Automação de processos de cobrança",
        "Redução de inadimplência em 20%"
      ],
      color: "emerald"
    },
    {
      company: "Centro Universitário Nilton Lins",
      role: "Assistente de Escritório",
      period: "2001 - 2005",
      location: "Brasil",
      description: "Suporte administrativo, gestão de documentos e atendimento a alunos e professores.",
      achievements: [
        "Organização de arquivo digital",
        "Melhoria nos processos internos",
        "Atendimento a 200+ alunos mensais"
      ],
      color: "emerald"
    }
  ];

  return (
    <section className="relative py-32 px-4 sm:px-8 overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-10" />
      
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-6 mb-16"
        >
          <div className="h-px w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="text-white">
              Trajetória Profissional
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
          className="inline-flex items-center gap-3 bg-emerald-500/20 backdrop-blur-sm border-2 border-emerald-400/40 px-6 py-3 rounded-full text-base sm:text-lg text-emerald-300 mb-12 shadow-lg shadow-emerald-500/20"
        >
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
          <span className="font-semibold tracking-wide">Especialista Sênior em Supply Chain</span>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[1.5rem] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-emerald-400/30 to-emerald-500/50" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative flex flex-col md:flex-row items-start gap-8 mb-16 last:mb-0 ${
                index % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)] md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[1.5rem] md:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-emerald-400 border-4 border-slate-900 shadow-lg shadow-emerald-500/30 z-10" />

              {/* Content Card */}
              <div className={`w-full md:w-auto flex-1 pl-12 md:pl-0 ${
                index % 2 === 0 ? "md:text-right" : "md:text-left"
              }`}>
                <div className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10`}>
                  {/* Company Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <Briefcase className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight">
                        {exp.company}
                      </h3>
                      <p className="text-emerald-400 font-medium tracking-wide">{exp.role}</p>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-300 text-sm leading-relaxed mb-4 font-light">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-2 text-sm text-zinc-400"
                      >
                        <ChevronRight className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <span>{achievement}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Decorative Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            { icon: Award, label: "Anos de Experiência", value: "20+", color: "emerald" },
            { icon: TrendingUp, label: "Projetos Concluídos", value: "500+", color: "emerald" },
            { icon: Users, label: "Equipes Lideradas", value: "100+", color: "emerald" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5"
            >
              <div className="inline-flex p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 mb-3">
                <stat.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-3xl font-bold text-emerald-400">
                {stat.value}
              </div>
              <p className="text-sm text-zinc-400 mt-1 font-light">{stat.label}</p>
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