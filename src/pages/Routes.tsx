import type { Page } from "@/types/page";
import LandingPage from "./public/LandingPage";
import ProjectPage from "./public/ProjectPage";

export const SiteMap: Array<Page> = [
  { name: "landing", path: "/", component: <LandingPage /> },
  { name: "proyecto", path: "/proyectos/:slug", component: <ProjectPage /> },
];
