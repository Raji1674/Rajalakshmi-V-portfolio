import heroImage from "@/assets/hero-abstract.jpg";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-20">
        <img src={heroImage} alt="Abstract tech gradient in deep blue, purple and teal" className="h-full w-full object-cover" />
      </div>
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center animate-enter">
          <span className="inline-block rounded-full border px-3 py-1 text-xs text-muted-foreground">Ambasamudram, Tirunelveli · Tamil Nadu</span>
          <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight md:text-5xl">
<<<<<<< HEAD
            Rajalakshmi V — Portfolio and Projects
=======
            Rajalakshmi V — Portfolio
>>>>>>> 1ccc3324c25ba0f9018ea13de4489e2a0eb01e83
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Python Trainer · BE CSE (Hons.) · Machine Learning · Data Science · AI
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button variant="hero" size="xl" asChild>
              <a href="#projects" onClick={(e)=>{e.preventDefault(); const el=document.getElementById('projects'); if(el){ const y=el.getBoundingClientRect().top+window.scrollY-72; window.scrollTo({top:y,behavior:'smooth'});} }}>
                View Projects
              </a>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="mailto:vrajalakshmi2k4@gmail.com"><Mail /> Contact Me</a>
            </Button>
            <Button variant="ghost" size="xl" asChild>
              <a href="https://www.linkedin.com/in/rajalakshmi-v-2b3882350" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
