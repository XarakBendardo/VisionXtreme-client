import { FileNode } from "../types";

export default function buildFileTree(files: File[]): Record<string, FileNode> {
    const tree: Record<string, FileNode> = {};

    files.forEach((file) => {
        const pathParts = file.webkitRelativePath.split("/");
        let currentLevel = tree;

        pathParts.forEach((part, index) => {
            if (!currentLevel[part]) {
                let filePath: string;
                let fileURL: string;
                const isDirectory = index !== pathParts.length - 1;
                if (isDirectory) {
                    filePath = "";
                    fileURL = "";
                } else {
                    filePath = file.webkitRelativePath;
                    fileURL = URL.createObjectURL(file);
                }
                currentLevel[part] = { filePath: filePath, fileURL: fileURL, isDirectory: isDirectory, children: {} };
            }
            currentLevel = currentLevel[part].children;
        });
    });

    return tree;
}
