import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography, useTheme } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { infoStorageActions } from "../../store/slices/infoSlice";

export default function InfoPopup() {
    const theme = useTheme();
    const { showInfoPopup, infoMessage } = useSelector((state: RootState) => state.info);
    const dispatch = useDispatch();

    function close() {
        dispatch(infoStorageActions.hideMessage());
    }

    return (
        <Dialog open={showInfoPopup} onClose={close}>
            <DialogTitle style={{ backgroundColor: theme.palette.background.default, textAlign: "center" }}>
                Information
            </DialogTitle>
            <DialogContent style={{ backgroundColor: theme.palette.background.default }}>
                <Typography>{infoMessage}</Typography>
            </DialogContent>
            <DialogActions style={{ backgroundColor: theme.palette.background.default }}>
                <Button onClick={close} color="primary" variant="contained">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
}
