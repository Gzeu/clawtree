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
    return JSON.parse(content) as TalentTree;
  } catch {
    return defaultTree();
  }
}

export function saveTree(baseDir: string, tree: TalentTree): void {
  const p = path.resolve(baseDir, TREE_FILE);
  fs.writeFileSync(
    p,
    JSON.stringify(tree, null, 2),
    "utf8"
  );
}
