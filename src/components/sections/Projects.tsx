import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import p1 from "@/assets/projects/plant-disease.jpg";
import p2 from "@/assets/projects/chronic-disease.jpg";
import p3 from "@/assets/projects/spam-email.jpg";
import p4 from "@/assets/projects/credit-eda.jpg";
import p5 from "@/assets/projects/portfolio.jpg";
import p6 from "@/assets/projects/ecommerce.jpg";
import p7 from "@/assets/projects/task-manager.jpg";
import p8 from "@/assets/projects/ai-image.jpg";

const projects = [
  {
    img: p1,
    title: "Utilizing AI for Plant Disease Detection",
    desc: "Machine learning‑based plant image analysis for accurate disease diagnosis.",
    stack: ["Python","TensorFlow","OpenCV"],
  },
  {
    img: p2,
    title: "Chronic Disease Prediction",
    desc: "AI model that predicts long‑term illness risks using medical history and analytics.",
    stack: ["Python","Scikit‑learn","Pandas"],
  },
  {
    img: p3,
    title: "Spam Email Detection",
    desc: "Filters malicious/unwanted emails using NLP and AI classification.",
    stack: ["Python","NLP","Scikit‑learn"],
  },
  {
    img: p4,
    title: "Credit EDA Detection",
    desc: "Statistical and ML techniques on credit data for trend and anomaly detection.",
    stack: ["Python","Pandas","Matplotlib"],
  },
  {
    img: p5,
    title: "Personal Portfolio Website",
    desc: "Responsive portfolio showcasing skills, achievements, and projects.",
    stack: ["HTML","CSS","JavaScript"],
  },
  {
    img: p6,
    title: "E‑Commerce Platform",
    desc: "Shopping site with cart, filtering, and payment gateway integration.",
    stack: ["React.js","Node.js","MongoDB"],
  },
  {
    img: p7,
    title: "Task Manager App",
    desc: "Productivity tool for creating tasks, reminders, and progress tracking.",
    stack: ["React.js","Firebase"],
  },
  {
    img: p8,
    title: "AI Image Generator",
    desc: "Generates unique images from text prompts using AI APIs.",
    stack: ["Python","OpenAI API"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="container py-16 md:py-24">
      <header className="mb-8">
        <h2 className="font-heading text-3xl font-semibold">Projects</h2>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.title} className="hover-scale">
            <CardHeader>
              <CardTitle className="text-xl">{p.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <img src={p.img} loading="lazy" alt={`${p.title} project visual`} className="mb-4 h-44 w-full rounded-md object-cover" />
              <p className="text-sm text-muted-foreground mb-3">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s} variant="secondary">{s}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
