import { Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { MediumHeader } from "../common/Header";

export default function BboxEditOptions() {
    const dispatch = useDispatch();

    function deleteSelectedBboxes() {
        dispatch(projectStorageActions.removeSelectedBboxes());
    }

    function deleteAllFileNodeBboxes() {
        dispatch(projectStorageActions.removeAllCurrentFileNodeBboxes());
    }

    return (
        <Box display={"flex"} flexDirection={"column"} height={"100%"} padding={"10px"} gap={"10px"}>
            <MediumHeader>Manage annotations</MediumHeader>
            <Button variant="contained" onClick={() => dispatch(projectStorageActions.selectAllBboxes())}>
                Select all
            </Button>
            <Button variant="contained" onClick={() => dispatch(projectStorageActions.unselectAllBboxes())}>
                Unselect all
            </Button>
            <Button variant="outlined" color="error" onClick={deleteSelectedBboxes}>
                Delete selected
            </Button>
            <Button variant="outlined" color="error" onClick={deleteAllFileNodeBboxes}>
                Delete all
            </Button>
        </Box>
    );
}
