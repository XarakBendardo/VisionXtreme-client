import { useEffect } from "react";
import UpperBar from "../components/project_page/UpperBar";
import MainContent from "../components/project_page/MainContent";
import { useAuth } from "../hooks/useAuth";
import { getFileUploadInfo, getProjectLabels } from "../network/service/projectService";
import { useDispatch } from "react-redux";
import { networkInfoActions } from "../store/slices/networkInfoSlice";
import { useApiCall } from "../hooks/useApiCall";
import { useParams } from "react-router-dom";
import { bboxStorageActions } from "../store/slices/bboxStorageSlice";

function UserProjectPage() {
    const { token } = useAuth();
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useParams();

    useEffect(() => {
        callApi(getFileUploadInfo, [token], (uploadInfo) => {
            dispatch(networkInfoActions.setNetworkInfo({ networkInfo: uploadInfo }));
        });
        if (projectName) {
            callApi(getProjectLabels, [projectName, token], (labels) => {
                dispatch(bboxStorageActions.setLabels({ labels: labels }));
            });
        }
    }, []);

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <UpperBar />
            <MainContent />
        </div>
    );
}

export default UserProjectPage;
