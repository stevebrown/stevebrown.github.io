import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useParams,
} from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { SiteMenu } from "./components/site-menu";
import { findProject } from "./data/projects";
import { site } from "./site";
import { typefaceFiles } from "./typefaces";

export function Layout({ children }: { children: ReactNode }) {
  const { slug } = useParams();
  const typeface = (slug && findProject(slug)?.typeface) || "site";

  return (
    <html lang="en" data-typeface={typeface} className="scheme-light-dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {typefaceFiles[typeface].map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <Meta />
        <Links />
      </head>
      <body className="bg-page text-ink">
        {/* isolate keeps Base UI popups above the page content. */}
        <div className="isolate mx-auto max-w-240 p-4">
          <a className="sr-only focus:not-sr-only focus:underline" href="#main">
            Skip to content
          </a>
          <header className="flex items-center justify-between">
            <Link className="underline" to="/">{site.name}</Link>
            <SiteMenu />
          </header>
          <main id="main" className="mt-6 space-y-4 outline-none" tabIndex={-1}>
            {children}
          </main>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <>
      <title>{`${notFound ? "Page not found" : "Something went wrong"} | ${site.name}`}</title>
      <h1 className="text-3xl font-bold">{notFound ? "Page not found" : "Something went wrong"}</h1>
      <p>
        <Link className="underline" to="/">Go to the home page</Link>
      </p>
      {import.meta.env.DEV && error instanceof Error ? <pre className="overflow-x-auto">{error.stack}</pre> : null}
    </>
  );
}
