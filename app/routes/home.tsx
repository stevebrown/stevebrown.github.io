import { Link } from "react-router";
import { projects } from "../data/projects";
import { pageMeta, site } from "../site";

export const meta = () => pageMeta({ description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <h1>{site.name}</h1>
      <p>Placeholder text for the introduction.</p>
      <h2>Projects</h2>
      <ul>
        {projects.map(({ slug, title, summary }) => (
          <li key={slug}>
            <Link to={`/projects/${slug}`}>{title}</Link>
            <p>{summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
