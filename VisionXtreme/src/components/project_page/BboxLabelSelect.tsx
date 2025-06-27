import { InputLabel, Select, MenuItem, FormControl } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { Bbox } from '../../utils/Bbox';
import { bboxStorageActions } from '../../store/bbox_storage/bboxStorageSlice';
import { getLabelName } from '../../utils/storeUtils';

interface BboxLabelSelectProps {
    bbox: Bbox;
    bboxId: string;
}

export default function BboxLabelSelect({ bbox, bboxId }: BboxLabelSelectProps) {
    const dispatch = useDispatch();
    const labelNames = useSelector((state: RootState) => state.bboxStorage.bboxMetadata.labels);
    const labelName = getLabelName(bbox.labelIndex);

    function handleLabelChange(newLabel: string) {
        const newLabelIndex = labelNames.indexOf(newLabel);
        dispatch(
            bboxStorageActions.replaceBboxInCurrentFileNode({
                oldBbox: bbox,
                newBbox: { ...bbox, labelIndex: newLabelIndex },
            }),
        );
    }

    return (
        <FormControl>
            <InputLabel id={`${bboxId}-label-select-label`} component="span">
                Label
            </InputLabel>
            <Select
                id={`${bboxId}-label-select`}
                labelId={`${bboxId}-label-select-label`}
                name="bbox-label"
                label="Label"
                value={labelName}
            >
                {labelNames.map((label, index) => (
                    <MenuItem key={index} value={label} onClick={() => handleLabelChange(label)}>
                        {label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
