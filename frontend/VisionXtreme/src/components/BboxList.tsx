import { memo, useState } from "react";
import {
  Box,
  Select,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  InputLabel,
  FormControl,
  Checkbox,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useSelector, useDispatch } from "react-redux";
import { RootState, store } from "../store/store";
import { Bbox } from "../utils/Bbox";
import { bboxStorageActions } from "../store/bbox_storage/bboxStorageSlice";
import styles from "../styles/MainPage.module.css";

type BboxListElementProps = {
  bbox: Bbox;
  checked: boolean;
};

function generateId(bbox: Bbox): string {
  return `${bbox.startX}-${bbox.startY}-${bbox.rectWidth}-${bbox.rectHeight}`;
}

export default function BboxList() {
  const currentFileNodeBboxes = useSelector((state: RootState) => state.bboxStorage.currentFileNode.bboxes);

  const bboxesWithIds = currentFileNodeBboxes.map((bbox) => ({ id: generateId(bbox), bbox: bbox }));

  return (
    <Box className={`${styles.scrollableY}`} height={"70%"}>
      <h3>Bounding boxes:</h3>
      <ul style={{ padding: "0px" }}>
        {bboxesWithIds &&
          bboxesWithIds.map((bboxWithId) => {
            return <BboxListElement key={bboxWithId.id} bbox={bboxWithId.bbox} checked={bboxWithId.bbox.isSelected} />;
          })}
      </ul>
    </Box>
  );
}

const BboxListElement = memo(({ bbox, checked }: BboxListElementProps) => {
  const dispatch = useDispatch();
  const labelNames = useSelector((state: RootState) => state.bboxStorage.bboxMetadata.labels);
  const [labelName, setLabelName] = useState<string>(getLabelName(bbox.labelIndex));
  const id = generateId(bbox);

  function getLabelName(labelIndex: number): string {
    if (labelIndex < 0 || labelIndex >= labelNames.length) {
      return "Unknown";
    }
    return labelNames[labelIndex];
  }

  function handleLabelChange(newLabel: string) {
    const newLabelIndex = labelNames.indexOf(newLabel);
    dispatch(
      bboxStorageActions.replaceBboxInCurrentFileNode({
        oldBbox: bbox,
        newBbox: { ...bbox, labelIndex: newLabelIndex },
      })
    );
    setLabelName(newLabel);
  }

  function handleCheckboxClick() {
    if (bbox.isSelected) {
      dispatch(bboxStorageActions.unselectBbox({ bbox: bbox }));
    } else {
      dispatch(bboxStorageActions.selectBbox({ bbox: bbox }));
    }
  }

  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls={`${id}-content`}
        id={`${id}-header`}
        className={styles.liNoDecorator}
      >
        <Checkbox
          id={`${id}-checkbox`}
          checked={checked}
          onClick={(event) => {
            event.stopPropagation(); // Prevent the accordion from expanding when clicking the checkbox
            handleCheckboxClick();
          }}
        />
        <Typography>{labelName}</Typography>
      </AccordionSummary>
      <AccordionDetails className={`${styles.bboxAccordionDetails}`}>
        <Typography>
          X: {bbox.startX}, Y: {bbox.startY}, W: {bbox.rectWidth}, H: {bbox.rectHeight}
        </Typography>
        <FormControl>
          <InputLabel id={`${id}-label-select-label`} component="span">
            Label
          </InputLabel>
          <Select
            id={`${id}-label-select`}
            labelId={`${id}-label-select-label`}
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
      </AccordionDetails>
    </Accordion>
  );
});
