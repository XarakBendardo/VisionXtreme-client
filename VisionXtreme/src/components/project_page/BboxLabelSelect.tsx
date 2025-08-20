import { InputLabel, Select, MenuItem, FormControl } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { Bbox } from "../../utils/Bbox";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { useState } from "react";

interface BboxLabelSelectProps {
    bbox: Bbox;
    bboxId: string;
}

export default function BboxLabelSelect({ bbox, bboxId }: BboxLabelSelectProps) {
    const dispatch = useDispatch();
    const labelNames = useSelector((state: RootState) => state.projectStorage.bboxMetadata.labels);

    const [label, setLabel] = useState(bbox.label);

    function handleLabelChange(newLabel: string) {
        dispatch(
            projectStorageActions.replaceBboxInCurrentFileNode({
                oldBbox: bbox,
                newBbox: { ...bbox, label: newLabel },
            }),
        );
        setLabel(newLabel);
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
                value={label}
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
