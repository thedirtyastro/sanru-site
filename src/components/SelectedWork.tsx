import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function SelectedWork() {
  const [lead, ...rest] = projects;
  return (
    <section id="work" className="bg-ice px-[4vw] py-28">
      <h2 className="mb-16 font-display text-[clamp(3.5rem,8.3vw,8.5rem)] font-bold leading-[.88] tracking-[-.05em]">LESS TALK.<br />MORE WORK.</h2>
      <div className="grid gap-10 md:grid-cols-[7fr_5fr] md:items-start">
        <ProjectCard {...lead} />
        <div className="flex flex-col gap-10 md:pt-[120px]">{rest.map((p) => <ProjectCard key={p.slug} {...p} />)}</div>
      </div>
    </section>
  );
}
