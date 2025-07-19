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
        <Box height={"30%"}>
            <MediumHeader>Manage annotations</MediumHeader>
            <Button variant="contained" onClick={() => dispatch(bboxStorageActions.selectAllBboxes())}>
                Select all
            </Button>
            <Button variant="contained" onClick={() => dispatch(bboxStorageActions.unselectAllBboxes())}>
                Unselect all
            </Button>
            <Button variant="contained" onClick={deleteSelectedBboxes}>
                Delete selected
            </Button>
            <Button variant="contained" onClick={deleteAllFileNodeBboxes}>
                Delete all
            </Button>
        </Box>
    );
}
