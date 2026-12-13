import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components";
import Home from "./Home";

const base = new URL(import.meta.env.BASE_URL, window.location.origin).pathname;
const page = (name: keyof typeof import("./pages")) => async () => ({
  Component: (await import("./pages"))[name],
});
const router = createBrowserRouter(
  [
    {
      Component: Layout,
      HydrateFallback: () => (
        <div className="shell section" role="status">
          Loading Ricksfxhub…
        </div>
      ),
      children: [
        { index: true, Component: Home },
        { path: "about", lazy: page("About") },
        { path: "education", lazy: page("Education") },
        { path: "education/:slug", lazy: page("ProgrammeDetail") },
        { path: "market-insights", lazy: page("Insights") },
        { path: "market-insights/:slug", lazy: page("ArticleDetail") },
        { path: "results", lazy: page("Results") },
        { path: "community", lazy: page("Community") },
        { path: "contact", lazy: page("Contact") },
        { path: "privacy", lazy: page("Legal") },
        { path: "terms", lazy: page("Legal") },
        { path: "risk-disclosure", lazy: page("Legal") },
        { path: "*", lazy: page("NotFound") },
      ],
    },
  ],
  { basename: base === "/" ? "/" : base.replace(/\/+$/, "") },
);

export default function App() {
  return <RouterProvider router={router} />;
}
