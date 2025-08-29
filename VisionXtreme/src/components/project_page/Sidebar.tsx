import { useEffect } from "react";
import { FileTree } from "./FileTree";
import { useAuth } from "../../hooks/useAuth";
import { getUserProjectImageNames } from "../../network/service/projectService";
import { useApiCall } from "../../hooks/useApiCall";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { MediumHeader } from "../common/Header";
import buildFileTree from "../../utils/FileNode";
import useNonNullParams from "../../hooks/useNonNullParams";

export default function Sidebar() {
    const { token } = useAuth();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const fileTree = useSelector((state: RootState) => state.projectStorage.fileNodeTree);
    const dispatch = useDispatch();

    useEffect(() => {
        callApi(getUserProjectImageNames, [projectName, token], (fileNamesList) => {
            const fileTree = buildFileTree(fileNamesList);
            dispatch(projectStorageActions.setFileNodeTree({ fileTree: fileTree }));
        });
    }, []);

    return (
        <div
            style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", padding: "10px", gap: "10px" }}>
                <MediumHeader>{projectName}</MediumHeader>
            </div>
            <div
                style={{
                    flex: 1,
                    minHeight: 0, // Important to prevent overflow in flex layouts
                    overflow: "scroll",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <FileTree nodes={fileTree} />
            </div>
        </div>
    );
}
