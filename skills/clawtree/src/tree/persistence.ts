import fs   from "fs";
import path from "path";
import { defaultTree, type TalentTree } from "./skillTree";

const TREE_FILE = "talent-tree.json";

export function loadTree(baseDir: string): TalentTree {
  const p = path.resolve(baseDir, TREE_FILE);
  if (!fs.existsSync(p)) return defaultTree();
  try {
    const content = fs.readFileSync(p, "utf8");
    if (!content || content.trim() === "") return defaultTree();
    const parsed = JSON.parse(content);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return defaultTree();
    return parsed as TalentTree;
  } catch {
    return defaultTree();
  }
}

export function saveTree(baseDir: string, tree: TalentTree): void {
  const p = path.resolve(baseDir, TREE_FILE);
  const dir = path.dirname(p);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  try {
    fs.writeFileSync(
      p,
      JSON.stringify(tree, null, 2),
      "utf8"
    );
  } catch (err) {
    console.error(`Failed to save talent tree to ${p}:`, err);
  }
}
