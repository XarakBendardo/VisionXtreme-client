import { Box, Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { bboxStorageActions } from '../../store/bbox_storage/bboxStorageSlice';
import styles from '../../styles/MainPage.module.css';

export default function BboxEditOptions() {
    const dispatch = useDispatch();

    function deleteSelectedBboxes() {
        dispatch(bboxStorageActions.removeSelectedBboxes());
    }

    function deleteAllFileNodeBboxes() {
        dispatch(bboxStorageActions.removeAllCurrentFileNodeBboxes());
    }

    return (
        <Box className={`${styles.borderPrimaryTop}`} height={'30%'}>
            <h3>Bounding Box Edit Options</h3>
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
