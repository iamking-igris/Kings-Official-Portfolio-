import { site, navItems } from "@/data/site";
import { projects } from "@/data/projects";
export default function sitemap() {
  return [
    ...navItems.map((item) => item.href),
    ...projects.map((project) => "/work/" + project.slug),
  ].map((path) => ({ url: site.url + path }));
}
