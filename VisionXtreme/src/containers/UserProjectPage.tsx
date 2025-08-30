import { useEffect } from "react";
import UpperBar from "../components/project_page/UpperBar";
import MainContent from "../components/project_page/MainContent";
import { useAuth } from "../hooks/useAuth";
import {
    getFileUploadInfo,
    getProjectStatusInfo,
    getProjectLabels,
    getDetectionModelTrainingResults,
} from "../network/service/projectService";
import { useDispatch, useSelector } from "react-redux";
import { networkInfoActions } from "../store/slices/networkInfoSlice";
import { useApiCall } from "../hooks/useApiCall";
import { projectStorageActions } from "../store/slices/projectStorageSlice";
import useNonNullParams from "../hooks/useNonNullParams";
import { RootState, store } from "../store/store";
import { showMessage } from "../store/reducerWrappers";
import { isAnyProjectBlockingActionRunning } from "../utils/projectUtils";
import { objectEquals } from "../utils/comparators";

function UserProjectPage() {
    const { token } = useAuth();
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const projectStatusInfo = useSelector((state: RootState) => state.projectStorage.projectStatusInfo);

    useEffect(() => {
        callApi(getFileUploadInfo, [token], (uploadInfo) => {
            dispatch(networkInfoActions.setNetworkInfo({ networkInfo: uploadInfo }));
        });
        callApi(getProjectLabels, [projectName, token], (labels) => {
            dispatch(projectStorageActions.setLabels({ labels: labels }));
        });
        callApi(getProjectStatusInfo, [projectName, token], (info) => {
            dispatch(projectStorageActions.setProjectStatusInfo({ info: info }));
        });
        callApi(
            getDetectionModelTrainingResults,
            [projectName, token],
            (results) => {
                dispatch(projectStorageActions.setTrainingResults({ results: results }));
            },
            (error) => {
                if (error.status === 404) {
                    dispatch(projectStorageActions.setTrainingResults({ results: null }));
                }
            },
        );
    }, []);

    useEffect(() => {
        if (!isAnyProjectBlockingActionRunning(projectStatusInfo)) {
            return;
        }

        const interval = setInterval(async () => {
            callApi(getProjectStatusInfo, [projectName, token], (info) => {
                if (projectStatusInfo.isVlModelRunning && !info.isVlModelRunning) {
                    clearInterval(interval);
                    showMessage("Preannotation has been succesfully performed.");
                }

                if (projectStatusInfo.isDetectionModelTrainingRunning && !info.isDetectionModelTrainingRunning) {
                    clearInterval(interval);
                    callApi(getDetectionModelTrainingResults, [projectName, token], (results) => {
                        dispatch(projectStorageActions.setTrainingResults({ results }));
                    });
                    showMessage("Training of detection model has been finished.");
                }

                if (!objectEquals(projectStatusInfo, info)) {
                    dispatch(projectStorageActions.setProjectStatusInfo({ info: info }));
                }
            });
        }, 3000);
    }, [projectStatusInfo]);

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <UpperBar />
            <MainContent />
        </div>
    );
}

export default UserProjectPage;
