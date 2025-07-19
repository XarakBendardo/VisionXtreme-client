import { Box, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { MediumHeader } from "../common/Header";

export default function BboxEditOptions() {
    const dispatch = useDispatch();

    function deleteSelectedBboxes() {
        dispatch(bboxStorageActions.removeSelectedBboxes());
    }

    function deleteAllFileNodeBboxes() {
        dispatch(bboxStorageActions.removeAllCurrentFileNodeBboxes());
    }

    return (
        <Box display={"flex"} flexDirection={"column"} height={"100%"} padding={"10px"} gap={"10px"}>
            <MediumHeader>Manage annotations</MediumHeader>
            <Button variant="contained" onClick={() => dispatch(bboxStorageActions.selectAllBboxes())}>
                Select all
            </Button>
            <Button variant="contained" onClick={() => dispatch(bboxStorageActions.unselectAllBboxes())}>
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
