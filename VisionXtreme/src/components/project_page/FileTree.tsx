import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { RootState, store } from "../../store/store";
import { List, ListItem, Typography } from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import ImageIcon from "@mui/icons-material/Image";
import { FileNode } from "../../types";
import { useApiCall } from "../../hooks/useApiCall";
import { getImage, getImageAnnotations } from "../../network/service/projectService";
import { useParams } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Bbox } from "../../utils/Bbox";

type FileTreeProps = {
    nodes: Record<string, FileNode>;
};

type TreeNodeProps = {
    name: string;
    node: FileNode;
    getFileUrl: (fileName: string) => string | null;
    addFileUrl: (fileName: string, fileUrl: string) => void;
};

/**
 * Renders a recursive file tree based on a structure of FileNode objects.
 * Allows navigation through folders and selection of individual files.
 *
 * @param nodes - The root-level nodes of the file tree.
 * @returns A React component representing the file tree.
 */
export function FileTree({ nodes }: FileTreeProps) {
    const [cachedFiles, setCachedFiles] = useState<Record<string, string>>({});

    function getFileUrl(fileName: string) {
        if (fileName in cachedFiles) {
            return cachedFiles[fileName];
        }
        return null;
    }

    function addFileUrl(fileName: string, fileUrl: string) {
        setCachedFiles((prev) => {
            prev[fileName] = fileUrl;
            return prev;
        });
    }

    return (
        <List>
            {Object.entries(nodes).map(([name, node]) => (
                <TreeNode key={name} name={name} node={node} getFileUrl={getFileUrl} addFileUrl={addFileUrl} />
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
function TreeNode({ name, node, getFileUrl, addFileUrl }: TreeNodeProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useParams();
    const { token } = useAuth();
    const labels = useSelector((state: RootState) => state.bboxStorage.bboxMetadata.labels);
    const fileNodesInStore = useSelector((state: RootState) => state.bboxStorage.storage);

    function handleDirClick() {
        setIsExpanded(!isExpanded);
    }

    function getImageBboxes(imgUrl: string) {
        if (!projectName) {
            return;
        }

        if (node.filePath in fileNodesInStore) {
            const bboxes = fileNodesInStore[node.filePath];
            dispatch(
                bboxStorageActions.setCurrentFileNode({ filePath: node.filePath, fileURL: imgUrl, bboxes: bboxes }),
            );
            return;
        }

        dispatch(bboxStorageActions.addFile({ filePath: node.filePath }));
        callApi(getImageAnnotations, [projectName, node.filePath, token], (annotations) => {
            const bboxes: Bbox[] = annotations.map((annotation) => ({
                startX: annotation.xCenter,
                startY: annotation.yCenter,
                rectWidth: annotation.width,
                rectHeight: annotation.height,
                label: labels[annotation.classIdx],
                isSelected: false,
            }));
            dispatch(bboxStorageActions.setFileNodeBboxes({ filePath: node.filePath, bboxes: bboxes }));
            dispatch(
                bboxStorageActions.setCurrentFileNode({ filePath: node.filePath, fileURL: imgUrl, bboxes: bboxes }),
            );
        });
    }

    function handleFileClick() {
        if (!projectName) {
            return;
        }

        let imgUrl = getFileUrl(node.filePath);
        if (imgUrl) {
            getImageBboxes(imgUrl);
        } else {
            callApi(getImage, [projectName, node.filePath, token], (img) => {
                const imgUrl = URL.createObjectURL(img);
                addFileUrl(node.filePath, imgUrl);
                getImageBboxes(imgUrl);
            });
        }
    }

    return (
        <ListItem>
            {node.isDirectory ? (
                <div>
                    <div onClick={handleDirClick} style={fileTreeNodeHeaderStyle}>
                        {isExpanded ? <FolderOpenIcon /> : <FolderIcon />}
                        <Typography>{name}</Typography>
                    </div>
                    {isExpanded && <FileTree nodes={node.children} />}
                </div>
            ) : (
                <div onClick={handleFileClick} style={fileTreeNodeHeaderStyle}>
                    <ImageIcon />
                    <Typography>{name}</Typography>
                </div>
            )}
        </ListItem>
    );
}
