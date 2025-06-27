/**
 * Represents a node in a file tree. A node can either be a file or a directory.
 */
export class FileNode {
    private _filePath: string;
    private _fileURL: string;
    private _children: { [key: string]: FileNode };

    constructor(filePath: string = '', fileURL: string = '') {
        this._filePath = filePath;
        this._fileURL = fileURL;
        this._children = {};
    }

    /**
     * `"file"` or `"dir"`.
     */
    get type(): string {
        return this.filePath === '' ? 'dir' : 'file';
    }

    /**
     * Gets the full relative path of the file.
     * @throws Error if the node does not represent a file.
     */
    get filePath(): string {
        return this._filePath;
    }

    /**
     * Gets the file object.
     * @throws Error if the node does not represent a file.
     */
    get fileURL(): string {
        return this._fileURL;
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
        const pathParts = file.webkitRelativePath.split('/');
        let currentLevel = tree;

        pathParts.forEach((part, index) => {
            if (!currentLevel[part]) {
                let filePath: string;
                let fileURL: string;
                const isFile = index === pathParts.length - 1;
                if (isFile) {
                    filePath = file.webkitRelativePath;
                    fileURL = URL.createObjectURL(file);
                } else {
                    filePath = '';
                    fileURL = '';
                }
                currentLevel[part] = new FileNode(filePath, fileURL);
            }
            currentLevel = currentLevel[part].children;
        });
    });

    return tree;
}
