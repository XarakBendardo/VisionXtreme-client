import { useState } from "react";

export function FileTree({ nodes }) {
  return (
    <ul>
      {Object.entries(nodes).map(([name, node]) => (
        <TreeNode key={name} name={name} node={node} />
      ))}
    </ul>
  );
}

export function buildFileTree(files) {
  const tree = {};

  files.forEach((file) => {
    const pathParts = file.webkitRelativePath.split("/");
    let currentLevel = tree;

    pathParts.forEach((part, index) => {
      if (!currentLevel[part]) {
        currentLevel[part] = {
          type: index === pathParts.length - 1 ? "file" : "dir",
          file: index === pathParts.length - 1 ? file : null,
          children: {},
        };
      }
      currentLevel = currentLevel[part].children;
    });
  });

  return tree;
}

function TreeNode({ name, node }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <li>
      {node.type === "file" ? (
        <span>{name}</span>
      ) : (
        <>
          <span onClick={handleClick} style={{ cursor: "pointer" }}>
            {isExpanded ? "📂" : "📁"} {name}
          </span>
          {isExpanded && <FileTree nodes={node.children} />}
        </>
      )}
    </li>
  );
}
