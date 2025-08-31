import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography, useTheme } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { infoStorageActions } from "../../store/slices/infoSlice";
import CloseIcon from "@mui/icons-material/Close";

export default function InfoPopup() {
    const theme = useTheme();
    const { showInfoPopup, infoMessage } = useSelector((state: RootState) => state.info);
    const dispatch = useDispatch();
    const onConfirm = useSelector((state: RootState) => state.info.confirmAction);

    function close() {
        dispatch(infoStorageActions.hideMessage());
    }

    function handleConfirm() {
        if (onConfirm) {
            onConfirm();
        }
        close();
    }

    return (
        <Dialog open={showInfoPopup} onClose={close}>
            <DialogTitle style={{ backgroundColor: theme.palette.background.default, textAlign: "center" }}>
                Information
            </DialogTitle>
            <DialogContent style={{ backgroundColor: theme.palette.background.default }}>
                <Typography>{infoMessage}</Typography>
            </DialogContent>
            <DialogActions
                style={{
                    backgroundColor: theme.palette.background.default,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                }}
            >
                <Button onClick={close} color="primary" variant="outlined">
                    <CloseIcon />
                    {onConfirm ? "Cancel" : "Close"}
                </Button>
                {onConfirm && (
                    <Button color="primary" variant="contained" onClick={handleConfirm}>
                        Ok
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}
