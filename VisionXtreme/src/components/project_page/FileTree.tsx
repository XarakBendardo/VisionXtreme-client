import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { RootState, store } from "../../store/store";
import { List, ListItem, Typography } from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import ImageIcon from "@mui/icons-material/Image";
import { FileNode } from "../../types";
import { useApiCall } from "../../hooks/useApiCall";
import { getImage, getImageAnnotations } from "../../network/service/projectService";
import { useAuth } from "../../hooks/useAuth";
import { Bbox } from "../../utils/Bbox";
import useNonNullParams from "../../hooks/useNonNullParams";
import { annotations2Bboxes } from "../../utils/converters";

interface FileTreeProps {
    nodes: Record<string, FileNode>;
}

interface TreeNodeProps {
    name: string;
    node: FileNode;
    getFileUrl: (fileName: string) => string | null;
    addFileUrl: (fileName: string, file: Blob) => string;
}

export function FileTree({ nodes }: FileTreeProps) {
    const [cachedFiles, setCachedFiles] = useState<Record<string, string>>({});

    function getFileUrl(fileName: string) {
        if (fileName in cachedFiles) {
            return cachedFiles[fileName];
        }
        return null;
    }

    function addFileUrl(fileName: string, file: Blob) {
        const fileUrl = URL.createObjectURL(file);
        setCachedFiles((prev) => {
            prev[fileName] = fileUrl;
            return prev;
        });
        return fileUrl;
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

function TreeNode({ name, node, getFileUrl, addFileUrl }: TreeNodeProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const { token } = useAuth();
    const fileNodesInStore = useSelector((state: RootState) => state.projectStorage.storage);

    function handleDirClick() {
        setIsExpanded(!isExpanded);
    }

    function getImageBboxes(imgUrl: string) {
        if (node.filePath in fileNodesInStore) {
            const bboxes = fileNodesInStore[node.filePath];
            dispatch(
                projectStorageActions.setCurrentFileNode({ filePath: node.filePath, fileURL: imgUrl, bboxes: bboxes }),
            );
        } else {
            dispatch(projectStorageActions.addFile({ filePath: node.filePath }));
            callApi(getImageAnnotations, [projectName, node.filePath, token], (annotations) => {
                const bboxes: Bbox[] = annotations2Bboxes(annotations);
                dispatch(projectStorageActions.setFileNodeBboxes({ filePath: node.filePath, bboxes: bboxes }));
                dispatch(
                    projectStorageActions.setCurrentFileNode({
                        filePath: node.filePath,
                        fileURL: imgUrl,
                        bboxes: bboxes,
                    }),
                );
            });
        }
    }

    function handleFileClick() {
        let imgUrl = getFileUrl(node.filePath);
        if (imgUrl) {
            getImageBboxes(imgUrl);
        } else {
            callApi(getImage, [projectName, node.filePath, token], (img) => {
                imgUrl = addFileUrl(node.filePath, img);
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
