import { useState } from "react";

export function FileTree({ nodes, setCurrentImg, currentFileNodeRef }) {
  return (
    <ul>
      {Object.entries(nodes).map(([name, node]) => (
        <TreeNode
          key={name}
          name={name}
          node={node}
          setCurrentImg={setCurrentImg}
          currentFileNodeRef={currentFileNodeRef}
        />
      ))}
    </ul>
  );
}

function TreeNode({ name, node, setCurrentImg, currentFileNodeRef }) {
  const [isExpanded, setIsExpanded] = useState(false);

  function handleDirClick() {
    setIsExpanded(!isExpanded);
  }

  function handleFileClick() {
    if (node.file) {
      const imageUrl = URL.createObjectURL(node.file);
      setCurrentImg(imageUrl);
      currentFileNodeRef.current = node;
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
            <FileTree nodes={node.children} setCurrentImg={setCurrentImg} currentFileNodeRef={currentFileNodeRef} />
          )}
        </>
      )}
    </li>
  );
}
