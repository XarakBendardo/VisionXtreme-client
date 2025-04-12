export class FileNode {
  constructor(type, file = null) {
    this.filePath = file ? file.webkitRelativePath : null;
    this.type = type;
    this.file = file;
    this.children = {};
  }
}

export default function buildFileTree(files) {
  const tree = {};

  files.forEach((file) => {
    const pathParts = file.webkitRelativePath.split("/");
    let currentLevel = tree;

    pathParts.forEach((part, index) => {
      if (!currentLevel[part]) {
        const nodeType = index === pathParts.length - 1 ? "file" : "dir";
        const nodeFile = index === pathParts.length - 1 ? file : null;
        currentLevel[part] = new FileNode(nodeType, nodeFile);
      }
      currentLevel = currentLevel[part].children;
    });
  });

  return tree;
}
