import { useState } from "react";

export function FileTree({ nodes, setCurrentImg, currentFileNode }) {
  return (
    <ul>
      {Object.entries(nodes).map(([name, node]) => (
        <TreeNode key={name} name={name} node={node} setCurrentImg={setCurrentImg} currentFileNode={currentFileNode} />
      ))}
    </ul>
  );
}

function TreeNode({ name, node, setCurrentImg, currentFileNode }) {
  const [isExpanded, setIsExpanded] = useState(false);

  function handleDirClick() {
    setIsExpanded(!isExpanded);
  }

  function handleFileClick() {
    if (node.file) {
      const imageUrl = URL.createObjectURL(node.file);
      setCurrentImg(imageUrl);
      currentFileNode.current = node;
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
          {isExpanded && (
            <FileTree nodes={node.children} setCurrentImg={setCurrentImg} currentFileNode={currentFileNode} />
          )}
        </>
      )}
    </li>
  );
}
