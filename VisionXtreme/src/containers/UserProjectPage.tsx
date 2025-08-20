import { useEffect } from "react";
import UpperBar from "../components/project_page/UpperBar";
import MainContent from "../components/project_page/MainContent";
import { useAuth } from "../hooks/useAuth";
import { getFileUploadInfo, getProjectLabels } from "../network/service/projectService";
import { useDispatch } from "react-redux";
import { networkInfoActions } from "../store/slices/networkInfoSlice";
import { useApiCall } from "../hooks/useApiCall";
import { projectStorageActions } from "../store/slices/projectStorageSlice";
import useNonNullParams from "../hooks/useNonNullParams";

function UserProjectPage() {
    const { token } = useAuth();
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();

    useEffect(() => {
        callApi(getFileUploadInfo, [token], (uploadInfo) => {
            dispatch(networkInfoActions.setNetworkInfo({ networkInfo: uploadInfo }));
        });
        callApi(getProjectLabels, [projectName, token], (labels) => {
            dispatch(projectStorageActions.setLabels({ labels: labels }));
        });
    }, []);

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <UpperBar />
            <MainContent />
        </div>
    );
}

export default UserProjectPage;
