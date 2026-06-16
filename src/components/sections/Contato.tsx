"use client";

import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  CheckCircle2,
  Award,
  Loader2
} from "lucide-react";
import { useState } from "react";

export default function Contato() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Opção 1: Usando mailto (abre o email do usuário)
      // Esta é a forma mais simples e não requer backend
      const subject = encodeURIComponent(formData.assunto || "Contato pelo Site");
      const body = encodeURIComponent(
        `Nome: ${formData.nome}\n` +
        `Email: ${formData.email}\n\n` +
        `${formData.mensagem}`
      );
      window.location.href = `mailto:obarbosa957@gmail.com?subject=${subject}&body=${body}`;
      
      // Opção 2: Se você tiver um backend, pode usar fetch
      // const response = await fetch('/api/contato', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      
      setIsSubmitted(true);
      setFormData({ nome: "", email: "", assunto: "", mensagem: "" });
      setTimeout(() => setIsSubmitted(false), 3000);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      alert("Erro ao enviar mensagem. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-32 px-4 sm:px-8 overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-10" />
      
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400/50 rounded-full blur-[2px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-emerald-400/50 rounded-full blur-[2px] animate-pulse delay-700" />

      <div className="relative max-w-5xl mx-auto">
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
              Vamos Conversar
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
          Interessado em transformar sua cadeia de suprimentos? Entre em contato para uma conversa estratégica.
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Cards */}
            {[
              { icon: Mail, label: "Email", value: "obarbosa957@gmail.com", href: "mailto:obarbosa957@gmail.com" },
              { icon: Phone, label: "Telefone", value: "(92) 99105-4321", href: "tel:+5592991054321" },
              { icon: MapPin, label: "Localização", value: "Manaus, AM - Brasil", href: "#" },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group block bg-gradient-to-br from-emerald-500/5 to-zinc-900/90 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex-shrink-0">
                    <item.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-white font-medium truncate group-hover:text-emerald-400 transition-colors">
                      {item.value}
                    </p>
                  </div>
                  <Send className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.a>
            ))}

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 w-fit"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-emerald-400">Disponível para novos projetos</span>
            </motion.div>

            {/* Info adicional */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="text-xs text-zinc-500 font-light"
            >
              * Ao enviar, você será redirecionado para seu cliente de email
            </motion.p>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight">
                Envie uma Mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2 font-light">
                    Nome *
                  </label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none font-light"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2 font-light">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none font-light"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2 font-light">
                    Assunto *
                  </label>
                  <input
                    type="text"
                    name="assunto"
                    value={formData.assunto}
                    onChange={handleChange}
                    required
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none font-light"
                    placeholder="Assunto da mensagem"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2 font-light">
                    Mensagem *
                  </label>
                  <textarea
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none resize-none font-light"
                    placeholder="Sua mensagem..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 ${
                    isSubmitted 
                      ? "bg-emerald-500" 
                      : isSubmitting
                      ? "bg-emerald-600/70 cursor-not-allowed"
                      : "bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40"
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Enviando...
                    </span>
                  ) : isSubmitted ? (
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Mensagem Enviada!
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Enviar Mensagem
                    </span>
                  )}
                </motion.button>
              </form>

              {/* Trust Indicators */}
              <div className="mt-6 flex items-center justify-center gap-6 text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Resposta em 24h
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Conversa confidencial
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Atendimento personalizado
                </span>
              </div>
            </div>
          </motion.div>
        </div>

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