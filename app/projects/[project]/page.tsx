import { notFound } from "next/navigation";
import {
  getProjects,
  getProjectTree,
  getMarkdownContent,
  getAllContentPaths,
  ContentType,
  ContentNode,
  MarkdownContent,
} from "@/lib/content";
import { ProjectView } from "./project-view";

interface PageProps {
  params: Promise<{ project: string }>;
}

export async function generateStaticParams() {
  const projects = getProjects();
  return projects.map((p) => ({ project: p.slug }));
}

type ContentMap = Record<string, MarkdownContent>;

function makeContentKey(topicPath: string[], contentType: ContentType): string {
  return `${topicPath.join("/")}::${contentType}`;
}

function findFirstContent(
  nodes: ContentNode[]
): { topicPath: string[]; contentType: ContentType } | null {
  for (const node of nodes) {
    const topicPath = node.path
      .slice(1)
      .map((s) => s.toLowerCase().replace(/\s+/g, "-"));
    if (node.contentTypes.length > 0) {
      return { topicPath, contentType: node.contentTypes[0] };
    }
    const child = findFirstContent(node.children);
    if (child) return child;
  }
  return null;
}

export default async function ProjectPage({ params }: PageProps) {
  const { project: projectSlug } = await params;
  const tree = getProjectTree(projectSlug);

  if (tree.length === 0) notFound();

  // Load all content for this project upfront
  const allPaths = getAllContentPaths().filter(
    (p) => p.projectSlug === projectSlug
  );

  const contentMap: ContentMap = {};
  await Promise.all(
    allPaths.map(async ({ topicPath, contentType }) => {
      const md = await getMarkdownContent(projectSlug, contentType, ...topicPath);
      if (md) {
        contentMap[makeContentKey(topicPath, contentType)] = md;
      }
    })
  );

  const first = findFirstContent(tree);
  const initialTopicPath = first?.topicPath ?? [];
  const initialContentType = first?.contentType ?? "notes";

  const projects = getProjects();
  const project = projects.find((p) => p.slug === projectSlug);

  return (
    <ProjectView
      projectName={project?.name ?? projectSlug}
      tree={tree}
      contentMap={contentMap}
      initialTopicPath={initialTopicPath}
      initialContentType={initialContentType}
    />
  );
}

export { makeContentKey };
