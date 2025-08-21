import { useEffect } from "react";
import UpperBar from "../components/project_page/UpperBar";
import MainContent from "../components/project_page/MainContent";
import { useAuth } from "../hooks/useAuth";
import { getFileUploadInfo, getIsVLModelRunning, getProjectLabels } from "../network/service/projectService";
import { useDispatch, useSelector } from "react-redux";
import { networkInfoActions } from "../store/slices/networkInfoSlice";
import { useApiCall } from "../hooks/useApiCall";
import { projectStorageActions } from "../store/slices/projectStorageSlice";
import useNonNullParams from "../hooks/useNonNullParams";
import { RootState } from "../store/store";
import { showMessage } from "../store/reducerWrappers";

function UserProjectPage() {
    const { token } = useAuth();
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const isVlModelRunning = useSelector((state: RootState) => state.projectStorage.modelsInfo.isVLModelRunning);

    useEffect(() => {
        callApi(getFileUploadInfo, [token], (uploadInfo) => {
            dispatch(networkInfoActions.setNetworkInfo({ networkInfo: uploadInfo }));
        });
        callApi(getProjectLabels, [projectName, token], (labels) => {
            dispatch(projectStorageActions.setLabels({ labels: labels }));
        });
        callApi(getIsVLModelRunning, [projectName, token], (projectVlModelStatus) => {
            dispatch(
                projectStorageActions.setVlModelIsRunning({ isVlModelRunning: projectVlModelStatus.isModelRunning }),
            );
        });
    }, []);

    useEffect(() => {
        if (!isVlModelRunning) {
            return;
        }

        const interval = setInterval(async () => {
            callApi(getIsVLModelRunning, [projectName, token], (projectVlModelStatus) => {
                dispatch(
                    projectStorageActions.setVlModelIsRunning({
                        isVlModelRunning: projectVlModelStatus.isModelRunning,
                    }),
                );
                if (!projectVlModelStatus.isModelRunning) {
                    clearInterval(interval);
                    showMessage("Preannotation has been succesfully performed.");
                }
            });
        }, 1000);
    }, [isVlModelRunning]);

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <UpperBar />
            <MainContent />
        </div>
    );
}

export default UserProjectPage;
