/**
 * Represents a node in a file tree. A node can either be a file or a directory.
 */
export class FileNode {
  private _file: File | null;
  private _children: { [key: string]: FileNode };

  constructor(file: File | null = null) {
    this._file = file;
    this._children = {};
  }

  /**
   * `"file"` or `"dir"`.
   */
  get type(): string {
    return this._file ? "file" : "dir";
  }

  /**
   * Gets the full relative path of the file.
   * @throws Error if the node does not represent a file.
   */
  get filePath(): string {
    if (!this._file) {
      throw new Error("File is not defined in directory FileNode.");
    }
    return this._file.webkitRelativePath;
  }

  /**
   * Gets the file object.
   * @throws Error if the node does not represent a file.
   */
  get file(): File {
    if (!this._file) {
      throw new Error("File is not defined in directory FileNode.");
    }
    return this._file;
  }

  /**
   * Gets the child nodes of this FileNode.
   */
  get children(): { [key: string]: FileNode } {
    return this._children;
  }
}

/**
 * Builds a tree of FileNode objects from an array of File objects.
 *
 * @param files - The list of files to build the tree from.
 * @returns A dictionary mapping top-level directory or file names to FileNode objects.
 */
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
