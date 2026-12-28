import { ArrowLeft } from "lucide-react";
import { data, Link } from "react-router";
import { findProject } from "../data/projects";
import { pageMeta } from "../site";
import type { Route } from "./+types/project";

export const meta = ({ params }: Route.MetaArgs) => {
  const project = findProject(params.slug);

  return project
    ? pageMeta({
        title: project.title,
        description: project.summary,
        path: `/projects/${project.slug}/`,
      })
    : [];
};

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = findProject(params.slug);
  if (!project) throw data(null, { status: 404 });

  return (
    <article className="space-y-4">
      <Link className="inline-flex items-center gap-2 underline" to="/">
        <ArrowLeft aria-hidden size={18} />
        All projects
      </Link>
      <h1 className="text-3xl font-bold">{project.title}</h1>
      {project.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </article>
  );
}
