import { useEffect } from "react";
import UpperBar from "../components/project_page/UpperBar";
import MainContent from "../components/project_page/MainContent";
import { useAuth } from "../hooks/useAuth";
import { getFileUploadInfo } from "../network/service/projectService";
import { useDispatch } from "react-redux";
import { networkInfoActions } from "../store/slices/networkInfoSlice";
import { useApiCall } from "../hooks/useApiCall";

function UserProjectPage() {
    const { token } = useAuth();
    const dispatch = useDispatch();
    const callApi = useApiCall();

    useEffect(() => {
        callApi(getFileUploadInfo, [token], (uploadInfo) => {
            dispatch(networkInfoActions.setNetworkInfo({ networkInfo: uploadInfo }));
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
