import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { SiteMenu } from "./components/site-menu";
import { site } from "./site";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <div className="root">
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <header className="site-header">
            <Link to="/">{site.name}</Link>
            <SiteMenu />
          </header>
          <main id="main" tabIndex={-1}>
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
      <h1>{notFound ? "Page not found" : "Something went wrong"}</h1>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
      {import.meta.env.DEV && error instanceof Error ? <pre>{error.stack}</pre> : null}
    </>
  );
}
