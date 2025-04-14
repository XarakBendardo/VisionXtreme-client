import { useState } from "react";
import { FileNode } from "../utils/FileNode";

type FileTreeProps = {
  nodes: Record<string, FileNode>;
  setCurrentFileNode: (node: FileNode) => void;
};

type TreeNodeProps = {
  name: string;
  node: FileNode;
  setCurrentFileNode: (node: FileNode) => void;
};

export function FileTree({ nodes, setCurrentFileNode }: FileTreeProps) {
  return (
    <ul>
      {Object.entries(nodes).map(([name, node]) => (
        <TreeNode key={name} name={name} node={node} setCurrentFileNode={setCurrentFileNode} />
      ))}
    </ul>
  );
}

function TreeNode({ name, node, setCurrentFileNode }: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  function handleDirClick() {
    setIsExpanded(!isExpanded);
  }

  function handleFileClick() {
    if (node.file) {
      setCurrentFileNode(node);
    }
  }

  return (
    <li>
      {node.type === "file" ? (
        <span onClick={handleFileClick} style={{ cursor: "pointer" }}>
          {name}
        </span>
      ) : (
        <>
          <span onClick={handleDirClick} style={{ cursor: "pointer" }}>
            {isExpanded ? "📂" : "📁"} {name}
          </span>
          {isExpanded && <FileTree nodes={node.children} setCurrentFileNode={setCurrentFileNode} />}
        </>
      )}
    </li>
  );
}
