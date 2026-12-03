import { Card, SketchSymbol } from "@portfolio/sketch-components";
import type { Project } from "../data/types";

type ProjectItemProps = { project: Project; index: number };

export function ProjectItem({ project, index }: ProjectItemProps) {
  return (
    <Card className="project-card">
      <div
        className={"project-illustration illustration-" + index}
        aria-hidden="true"
      >
        <div className={project.illustration.kind}>
          {project.illustration.symbol === "✳" ? (
            <SketchSymbol kind="star" />
          ) : (
            project.illustration.symbol
          )}
        </div>
        <span>{project.illustration.label}</span>
      </div>
      <div className="project-body">
        <div className="project-type">{project.type}</div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.tags}</div>
      </div>
    </Card>
  );
}
