import { useState } from "react";
import { useDispatch } from "react-redux";
import { FileNode } from "../../utils/FileNode";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { store } from "../../store/store";
import { List, ListItem, Typography } from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import ImageIcon from "@mui/icons-material/Image";

type FileTreeProps = {
    nodes: Record<string, FileNode>;
};

type TreeNodeProps = {
    name: string;
    node: FileNode;
};

/**
 * Renders a recursive file tree based on a structure of FileNode objects.
 * Allows navigation through folders and selection of individual files.
 *
 * @param nodes - The root-level nodes of the file tree.
 * @returns A React component representing the file tree.
 */
export function FileTree({ nodes }: FileTreeProps) {
    return (
        <List>
            {Object.entries(nodes).map(([name, node]) => (
                <TreeNode key={name} name={name} node={node} />
            ))}
        </List>
    );
}

const fileTreeNodeHeaderStyle: React.CSSProperties = {
    cursor: "pointer",
    display: "flex",
    flexDirection: "row",
    gap: "5px",
    alignItems: "center",
};

/**
 * Renders a single node in the file tree.
 * Directories can be expanded/collapsed, and files can be selected.
 *
 * @param name - The name of the node.
 * @param node - The FileNode object for this node.
 * @returns A React component representing a single node in the file tree.
 */
function TreeNode({ name, node }: TreeNodeProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const dispatch = useDispatch();

    function handleDirClick() {
        setIsExpanded(!isExpanded);
    }

    function handleFileClick() {
        dispatch(bboxStorageActions.addFile({ filePath: node.filePath }));
        const bboxes = store.getState().bboxStorage.storage[node.filePath] || [];
        dispatch(
            bboxStorageActions.setCurrentFileNode({ filePath: node.filePath, fileURL: node.fileURL, bboxes: bboxes }),
        );
    }

    return (
        <ListItem>
            {node.type === "file" ? (
                <div onClick={handleFileClick} style={fileTreeNodeHeaderStyle}>
                    <ImageIcon />
                    <Typography>{name}</Typography>
                </div>
            ) : (
                <div>
                    <div onClick={handleDirClick} style={fileTreeNodeHeaderStyle}>
                        {isExpanded ? <FolderOpenIcon /> : <FolderIcon />}
                        <Typography>{name}</Typography>
                    </div>
                    {isExpanded && <FileTree nodes={node.children} />}
                </div>
            )}
        </ListItem>
    );
}
