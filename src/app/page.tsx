import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Experiencia from "@/components/sections/Experiencia";
import Conquistas from "@/components/sections/Conquistas";
import Skills from "@/components/sections/Skills";
import Contato from "@/components/sections/Contato";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Hero />
      <Sobre />
      <Experiencia />
      <Conquistas />
      <Skills />
      <Contato />
    </main>
  );
}