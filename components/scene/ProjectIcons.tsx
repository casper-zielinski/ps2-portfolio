"use client";

import { useMemo } from "react";
import { projects, type Project } from "@/content/projects";
import { SaveIcon } from "./SaveIcon";
import { Coin, Cube, Slab } from "./shapes";
import { faceTexture } from "./textures";

function ProjectShape({ project }: { project: Project }) {
  const { shape, icon, shot, colors } = project;
  const { face, edge, padding = 0 } = colors;

  const maps = useMemo(() => {
    const square = { width: 256, height: 256, background: face, padding };
    const phone = { width: 420, height: 872, background: face };
    switch (shape) {
      case "card":
        return [
          faceTexture(icon, { ...square, width: 1024, height: 604 }),
        ] as const;
      case "phone":
        return [
          faceTexture(shot, { ...phone, padding: 10, cover: true }),
          faceTexture(icon, { ...phone, padding }),
        ] as const;
      default:
        return [faceTexture(icon, square)] as const;
    }
  }, [shape, icon, shot, face, padding]);

  switch (shape) {
    case "cube":
      return <Cube size={0.78} map={maps[0]} />;
    case "coin":
      return <Coin map={maps[0]} color={edge} />;
    case "card":
      return <Slab size={[1.12, 0.66, 0.12]} front={maps[0]} color={edge} />;
    case "phone":
      return (
        <Slab
          size={[0.52, 1.08, 0.07]}
          front={maps[0]}
          back={maps[1]}
          color={edge}
        />
      );
  }
}

export function ProjectIcons() {
  return projects.map((project, index) => (
    <SaveIcon key={project.key} id={project.key} index={index}>
      <ProjectShape project={project} />
    </SaveIcon>
  ));
}
