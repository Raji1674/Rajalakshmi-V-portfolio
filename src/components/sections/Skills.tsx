import { Badge } from "@/components/ui/badge";

const Section = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h3 className="font-heading text-xl font-semibold mb-3">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((it) => (
        <Badge key={it} variant="secondary">{it}</Badge>
      ))}
    </div>
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className="container py-16 md:py-24">
      <header className="mb-8">
        <h2 className="font-heading text-3xl font-semibold">Skills</h2>
      </header>
      <div className="grid gap-8 md:grid-cols-2">
        <Section title="Technical Skills" items={["Python","C","Machine Learning","Data Science","Digital Marketing","Artificial Intelligence","REST API integration","Cloud Deployment"]} />
        <Section title="Developer Tools" items={["VS Code","Photoshop","AWS Cloud","Git","GitHub","Postman","Figma"]} />
        <Section title="Problem‑Solving" items={["Debugging","Algorithmic thinking","Clean coding","Optimization"]} />
        <Section title="Soft Skills" items={["Communication","Adaptability","Collaboration","Time management","Creativity"]} />
        <Section title="Competitive Programming" items={["LeetCode rating 1632","Top 18% globally","800+ problems solved"]} />
      </div>
    </section>
  );
}
