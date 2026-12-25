import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { certificates } from "@/content/certificates";
import { path, skills } from "@/content/profile";
import { projects } from "@/content/projects";
import de from "@/messages/de.json";
import en from "@/messages/en.json";
import pl from "@/messages/pl.json";

const keys = (value: unknown, prefix = ""): string[] =>
  value && typeof value === "object" && !Array.isArray(value)
    ? Object.entries(value).flatMap(([k, v]) => keys(v, `${prefix}.${k}`))
    : [prefix];

describe("Inhalte", () => {
  it("alle Sprachen haben dieselben Schlüssel", () => {
    expect(keys(en)).toEqual(keys(de));
    expect(keys(pl)).toEqual(keys(de));
  });

  it("jeder Eintrag hat Texte", () => {
    expect(Object.keys(de.projects.items)).toEqual(projects.map((p) => p.key));
    expect(Object.keys(de.certificates.items).sort()).toEqual(
      certificates.map((c) => c.key).sort(),
    );
    expect(Object.keys(de.about.skills)).toEqual(Object.keys(skills));
    for (const p of path) expect(de.about.path[p.key]).toBeTruthy();
  });

  it("alle Bilder existieren", () => {
    const files = [
      ...projects.flatMap((p) => [p.icon, p.shot]),
      ...certificates.map((c) => c.image),
    ];
    for (const file of files)
      expect(existsSync(`public${file}`), file).toBe(true);
  });
});
