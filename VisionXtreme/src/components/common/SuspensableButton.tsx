import { Box, Button, CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

interface SuspensableButtonProps {
    text: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function SuspensableButton({ text, onClick }: SuspensableButtonProps) {
    const isVlModelRunning = useSelector((state: RootState) => state.projectStorage.projectStatusInfo.isVLModelRunning);

    return (
        <Button variant="contained" onClick={onClick} disabled={isVlModelRunning}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {text}
                {isVlModelRunning && <CircularProgress size={20} color="inherit" />}
            </Box>
        </Button>
    );
}
