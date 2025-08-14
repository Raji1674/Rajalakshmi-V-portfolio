import { Trophy } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="container py-16 md:py-24">
      <header className="mb-8 flex items-center gap-2">
        <Trophy className="text-accent" />
        <h2 className="font-heading text-3xl font-semibold">Achievements</h2>
      </header>
      <ul className="space-y-3">
        <li className="rounded-md border p-4">Ranked among Top 1% in Department and College.</li>
        <li className="rounded-md border p-4">Built a GenAI App during the SAWIT.AI Learnathon organized by GUVI Geek Networks at IITM Research Park.</li>
        <li className="rounded-md border p-4">Achieved LeetCode Top 18% ranking with contest rating of 1632 and over 800 problems solved.</li>
      </ul>
    </section>
  );
}
