import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const contentDir = path.join(process.cwd(), "content");

export type ContentType = "notes" | "flashcards" | "quizzes";

export interface ContentNode {
  name: string;
  slug: string;
  path: string[]; // relative path segments from project root
  contentTypes: ContentType[];
  children: ContentNode[];
}

export interface Project {
  name: string;
  slug: string;
  topicCount: number;
}

export interface MarkdownContent {
  title: string;
  description?: string;
  html: string;
  type: ContentType;
}

function slugify(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

function getContentTypes(dir: string): ContentType[] {
  const types: ContentType[] = [];
  const files = fs.readdirSync(dir);
  if (files.includes("notes.md")) types.push("notes");
  if (files.includes("flashcards.md")) types.push("flashcards");
  if (files.includes("quizzes.md")) types.push("quizzes");
  return types;
}

function buildTree(dir: string, pathSegments: string[]): ContentNode[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const nodes: ContentNode[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const entryPath = path.join(dir, entry.name);
    const segments = [...pathSegments, entry.name];
    const contentTypes = getContentTypes(entryPath);
    const children = buildTree(entryPath, segments);

    if (contentTypes.length > 0 || children.length > 0) {
      nodes.push({
        name: entry.name,
        slug: slugify(entry.name),
        path: segments,
        contentTypes,
        children,
      });
    }
  }

  return nodes;
}

export function getProjects(): Project[] {
  if (!fs.existsSync(contentDir)) return [];
  const entries = fs.readdirSync(contentDir, { withFileTypes: true });
  const projects: Project[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const projectPath = path.join(contentDir, entry.name);
    const tree = buildTree(projectPath, [entry.name]);

    let topicCount = 0;
    const countTopics = (nodes: ContentNode[]) => {
      for (const node of nodes) {
        topicCount++;
        countTopics(node.children);
      }
    };
    countTopics(tree);

    projects.push({
      name: entry.name,
      slug: slugify(entry.name),
      topicCount,
    });
  }

  return projects;
}

export function getProjectTree(projectSlug: string): ContentNode[] {
  if (!fs.existsSync(contentDir)) return [];
  const entries = fs.readdirSync(contentDir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (slugify(entry.name) === projectSlug) {
      return buildTree(path.join(contentDir, entry.name), [entry.name]);
    }
  }

  return [];
}

export async function getMarkdownContent(
  projectSlug: string,
  contentType: ContentType,
  ...topicPath: string[]
): Promise<MarkdownContent | null> {
  if (!fs.existsSync(contentDir)) return null;

  const projectEntries = fs.readdirSync(contentDir, { withFileTypes: true });
  let projectName: string | null = null;

  for (const entry of projectEntries) {
    if (entry.isDirectory() && slugify(entry.name) === projectSlug) {
      projectName = entry.name;
      break;
    }
  }

  if (!projectName) return null;

  // Resolve topic path segments (slugs → actual dir names)
  let currentDir = path.join(contentDir, projectName);
  const resolvedPath: string[] = [projectName];

  for (const segment of topicPath) {
    const dirs = fs.readdirSync(currentDir, { withFileTypes: true });
    const matched = dirs.find(
      (d) => d.isDirectory() && slugify(d.name) === segment
    );
    if (!matched) return null;
    currentDir = path.join(currentDir, matched.name);
    resolvedPath.push(matched.name);
  }

  const filePath = path.join(currentDir, `${contentType}.md`);
  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContent);

  const processed = await remark().use(remarkHtml).process(content);
  const html = processed.toString();

  return {
    title: data.title || resolvedPath[resolvedPath.length - 1],
    description: data.description,
    html,
    type: contentType,
  };
}

export function getAllContentPaths(): {
  projectSlug: string;
  topicPath: string[];
  contentType: ContentType;
}[] {
  const paths: {
    projectSlug: string;
    topicPath: string[];
    contentType: ContentType;
  }[] = [];

  if (!fs.existsSync(contentDir)) return paths;

  const projects = getProjects();

  const traverse = (nodes: ContentNode[], projectSlug: string) => {
    for (const node of nodes) {
      const topicPath = node.path.slice(1).map(slugify);
      for (const ct of node.contentTypes) {
        paths.push({ projectSlug, topicPath, contentType: ct });
      }
      traverse(node.children, projectSlug);
    }
  };

  for (const project of projects) {
    const tree = getProjectTree(project.slug);
    traverse(tree, project.slug);
  }

  return paths;
}
