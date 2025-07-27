import { FileNode } from "../types";

export default function buildFileTree(fileNames: string[]): Record<string, FileNode> {
    const tree: Record<string, FileNode> = {};

    fileNames.forEach((fileName) => {
        const pathParts = fileName.split("/");
        let currentLevel = tree;

        pathParts.forEach((part, index) => {
            if (!currentLevel[part]) {
                const isDirectory = index !== pathParts.length - 1;
                const filePath = isDirectory ? "" : fileName;
                currentLevel[part] = { filePath: filePath, isDirectory: isDirectory, children: {} };
            }
            currentLevel = currentLevel[part].children;
        });
    });

    return tree;
}
