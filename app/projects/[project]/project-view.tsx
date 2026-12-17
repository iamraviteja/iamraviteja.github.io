"use client";

import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ContentType, ContentNode, MarkdownContent } from "@/lib/content";
import { ChevronDown, ChevronRight, FileText, Layers, HelpCircle } from "lucide-react";

type ContentMap = Record<string, MarkdownContent>;

function makeContentKey(topicPath: string[], contentType: ContentType): string {
  return `${topicPath.join("/")}::${contentType}`;
}

const contentTypeConfig: Record<ContentType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  notes: { label: "Notes", icon: FileText },
  flashcards: { label: "Flashcards", icon: Layers },
  quizzes: { label: "Quiz", icon: HelpCircle },
};

const contentTypeBadgeVariant: Record<ContentType, "default" | "secondary" | "outline"> = {
  notes: "default",
  flashcards: "secondary",
  quizzes: "outline",
};

interface ProjectViewProps {
  projectName: string;
  tree: ContentNode[];
  contentMap: ContentMap;
  initialTopicPath: string[];
  initialContentType: ContentType;
}

function slugify(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function ProjectView({
  projectName,
  tree,
  contentMap,
  initialTopicPath,
  initialContentType,
}: ProjectViewProps) {
  const [activeTopicPath, setActiveTopicPath] = useState<string[]>(initialTopicPath);
  const [activeContentType, setActiveContentType] = useState<ContentType>(initialContentType);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(() => {
    const set = new Set<string>();
    const expand = (nodes: ContentNode[]) => {
      for (const node of nodes) {
        set.add(node.path.join("/"));
        expand(node.children);
      }
    };
    expand(tree);
    return set;
  });

  const content = contentMap[makeContentKey(activeTopicPath, activeContentType)] ?? null;

  const toggleExpand = (nodePathKey: string) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(nodePathKey)) next.delete(nodePathKey);
      else next.add(nodePathKey);
      return next;
    });
  };

  const renderTree = (nodes: ContentNode[], depth = 0): React.ReactNode => {
    return nodes.map((node) => {
      const nodeKey = node.path.join("/");
      const sluggedPath = node.path.slice(1).map(slugify);
      const isExpanded = expandedNodes.has(nodeKey);
      const hasChildren = node.children.length > 0;

      return (
        <div key={nodeKey}>
          <div
            className="flex items-center gap-1 py-1 rounded-sm hover:bg-accent cursor-pointer text-sm"
            style={{ paddingLeft: `${8 + depth * 16}px`, paddingRight: 8 }}
            onClick={() => hasChildren && toggleExpand(nodeKey)}
          >
            <span className="shrink-0 text-muted-foreground">
              {hasChildren ? (
                isExpanded ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )
              ) : (
                <span className="inline-block w-3.5" />
              )}
            </span>
            <span className="font-medium truncate">{node.name}</span>
          </div>

          {isExpanded && node.contentTypes.length > 0 && (
            <div>
              {node.contentTypes.map((ct) => {
                const { label, icon: Icon } = contentTypeConfig[ct];
                const isActive =
                  activeTopicPath.join("/") === sluggedPath.join("/") &&
                  activeContentType === ct;
                return (
                  <button
                    key={ct}
                    onClick={() => {
                      setActiveTopicPath(sluggedPath);
                      setActiveContentType(ct);
                    }}
                    className={`flex items-center gap-2 w-full text-left py-1 rounded-sm text-sm hover:bg-accent ${
                      isActive ? "bg-accent font-semibold" : ""
                    }`}
                    style={{ paddingLeft: `${8 + (depth + 1) * 16}px`, paddingRight: 8 }}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {isExpanded && hasChildren && renderTree(node.children, depth + 1)}
        </div>
      );
    });
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">{projectName}</h1>
      <div className="flex border rounded-lg overflow-hidden" style={{ minHeight: "70vh" }}>
        {/* Left nav */}
        <div className="w-64 shrink-0 border-r">
          <ScrollArea className="h-[70vh]">
            <div className="p-2">{renderTree(tree)}</div>
          </ScrollArea>
        </div>

        <Separator orientation="vertical" />

        {/* Right content */}
        <div className="flex-1 min-w-0">
          <ScrollArea className="h-[70vh]">
            <div className="p-6">
              {content ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-xl font-semibold">{content.title}</h2>
                    <Badge variant={contentTypeBadgeVariant[content.type]}>
                      {contentTypeConfig[content.type].label}
                    </Badge>
                  </div>
                  {content.description && (
                    <p className="text-muted-foreground mb-4">{content.description}</p>
                  )}
                  <div
                    className="prose prose-sm max-w-none dark:prose-invert"
                    dangerouslySetInnerHTML={{ __html: content.html }}
                  />
                </>
              ) : (
                <p className="text-muted-foreground">Select a topic from the left.</p>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
