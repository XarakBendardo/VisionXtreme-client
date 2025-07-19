import { memo } from "react";
import { Box, Accordion, AccordionSummary, AccordionDetails, Typography, Checkbox } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store/store";
import { Bbox, generateBboxId } from "../../utils/Bbox";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import styles from "../../styles/MainPage.module.css";
import BboxLabelSelect from "./BboxLabelSelect";
import { getLabelName } from "../../utils/storeUtils";
import { MediumHeader } from "../common/Header";

type BboxListElementProps = {
    bbox: Bbox;
    checked: boolean;
};

export default function BboxList() {
    const currentFileNodeBboxes = useSelector((state: RootState) => state.bboxStorage.currentFileNode.bboxes);

    const bboxesWithIds = currentFileNodeBboxes.map((bbox) => ({ id: generateBboxId(bbox), bbox: bbox }));

    return (
        <Box className={`${styles.scrollableY}`} height={"100%"}>
            <MediumHeader>Annotations</MediumHeader>
            <ul style={{ padding: "0px" }}>
                {bboxesWithIds &&
                    bboxesWithIds.map((bboxWithId) => {
                        return (
                            <BboxListElement
                                key={bboxWithId.id}
                                bbox={bboxWithId.bbox}
                                checked={bboxWithId.bbox.isSelected}
                            />
                        );
                    })}
            </ul>
        </Box>
    );
}

const BboxListElement = memo(({ bbox, checked }: BboxListElementProps) => {
    const dispatch = useDispatch();
    const id = generateBboxId(bbox);
    const labelName = getLabelName(bbox.labelIndex);

    function handleCheckboxClick() {
        if (bbox.isSelected) {
            dispatch(bboxStorageActions.unselectBbox({ bbox: bbox }));
        } else {
            dispatch(bboxStorageActions.selectBbox({ bbox: bbox }));
        }
    }

    return (
        <Accordion
            onChange={(_, expanded) => {
                if (expanded !== checked) {
                    handleCheckboxClick();
                }
            }}
            // style={{ backgroundColor: "var(--bg-color-default)", color: "var(--font-color-primary)" }}
        >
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
                <BboxLabelSelect bbox={bbox} bboxId={id} />
            </AccordionDetails>
        </Accordion>
    );
});
