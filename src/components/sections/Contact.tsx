import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:vrajalakshmi2k4@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="container py-16 md:py-24">
      <header className="mb-8">
        <h2 className="font-heading text-3xl font-semibold">Contact</h2>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="rounded-lg border p-6">
          <div className="grid gap-4">
            <div>
              <label className="mb-1 block text-sm">Name</label>
              <input value={name} onChange={(e)=>setName(e.target.value)} required className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Email</label>
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="mb-1 block text-sm">Message</label>
              <textarea value={message} onChange={(e)=>setMessage(e.target.value)} required rows={5} className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <Button type="submit" variant="hero" size="lg">Send Message</Button>
          </div>
        </form>
        <aside className="rounded-lg border p-6">
          <ul className="space-y-4">
            <li className="flex items-center gap-3"><Mail className="text-accent" /><a href="mailto:vrajalakshmi2k4@gmail.com" className="story-link">vrajalakshmi2k4@gmail.com</a></li>
            <li className="flex items-center gap-3"><Phone className="text-accent" /><a href="tel:+916379542816" className="story-link">+91 6379542816</a></li>
            <li className="flex items-center gap-3"><Linkedin className="text-accent" /><a href="https://www.linkedin.com/in/rajalakshmi-v-2b3882350" target="_blank" rel="noreferrer" className="story-link">LinkedIn Profile</a></li>
          </ul>
          <div className="mt-6">
            <Button asChild variant="outline">
              <a href="/Resume-Rajalakshmi-V.pdf" download>Download Resume</a>
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
