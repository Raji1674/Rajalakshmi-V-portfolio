import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 72; // offset for navbar
  window.scrollTo({ top: y, behavior: "smooth" });
}

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between">
        <a href="#home" className="font-heading text-lg font-semibold" onClick={(e) => { e.preventDefault(); scrollToId("home"); }}>Rajalakshmi V</a>
        <ul className="hidden gap-6 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="story-link text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => { e.preventDefault(); scrollToId(l.id); }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <a href="/Resume-Rajalakshmi-V.pdf" download>
              Download Resume
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
