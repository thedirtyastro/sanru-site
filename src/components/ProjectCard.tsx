type Props = { name: string; kind: string; ratio: string };
export default function ProjectCard({ name, kind, ratio }: Props) {
  return (
    <article>
      <div className="hard flex items-end bg-mist p-4 text-[15px]" style={{ aspectRatio: ratio }}>Project image</div>
      <p className="mt-3 text-lg font-medium">{name} — {kind}</p>
    </article>
  );
}
