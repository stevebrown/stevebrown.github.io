import { Link } from "react-router";
import { projects } from "../data/projects";
import { pageMeta, site } from "../site";

export const meta = () => pageMeta({ description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold">{site.name}</h1>
      <p>Placeholder text for the introduction.</p>
      <h2 className="text-2xl font-bold">Projects</h2>
      <ul className="list-disc space-y-4 pl-6">
        {projects.map(({ slug, title, summary }) => (
          <li key={slug}>
            <Link className="underline" to={`/projects/${slug}`}>{title}</Link>
            <p>{summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
