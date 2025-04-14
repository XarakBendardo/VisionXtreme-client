export class FileNode {
  private _file: File | null;
  private _children: { [key: string]: FileNode };

  constructor(file: File | null = null) {
    this._file = file;
    this._children = {};
  }

  get type(): string {
    return this._file ? "file" : "dir";
  }

  get filePath(): string {
    if (!this._file) {
      throw new Error("File is not defined in directory FileNode.");
    }
    return this._file.webkitRelativePath;
  }

  get file(): File {
    if (!this._file) {
      throw new Error("File is not defined in directory FileNode.");
    }
    return this._file;
  }

  get children(): { [key: string]: FileNode } {
    return this._children;
  }
}

export default function buildFileTree(files: File[]): Record<string, FileNode> {
  const tree: Record<string, FileNode> = {};

  files.forEach((file) => {
    const pathParts = file.webkitRelativePath.split("/");
    let currentLevel = tree;

    pathParts.forEach((part, index) => {
      if (!currentLevel[part]) {
        const nodeFile = index === pathParts.length - 1 ? file : null;
        currentLevel[part] = new FileNode(nodeFile);
      }
      currentLevel = currentLevel[part].children;
    });
  });

  return tree;
}
