import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useEffect, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Tooltip from "@mui/material/Tooltip";
import { useTheme } from "@emotion/react";

export default function ProjectBlockingActionsInfo() {
    const projectStatusInfo = useSelector((state: RootState) => state.projectStorage.projectStatusInfo);
    const [message, setMessage] = useState("");
    const theme = useTheme();

    useEffect(() => {
        if (projectStatusInfo.isVlModelRunning) {
            setMessage("Running preannotation");
        } else if (projectStatusInfo.isDetectionModelTrainingRunning) {
            setMessage("Running detection model training");
        } else {
            setMessage("");
        }
    }, [projectStatusInfo]);

    if (!message) return null;

    return (
        <Tooltip
            title={message}
            arrow
            slotProps={{
                tooltip: {
                    sx: {
                        fontSize: 15,
                    },
                },
            }}
        >
            <CircularProgress color="inherit" />
        </Tooltip>
    );
}
