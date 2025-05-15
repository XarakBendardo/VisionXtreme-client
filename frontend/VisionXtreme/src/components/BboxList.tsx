import { memo } from "react";
import { Box } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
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
  const selectedBboxes = useSelector((state: RootState) => state.bboxStorage.currentFileNode.selectedBboxes);

  const bboxesWithIds = currentFileNodeBboxes.map((bbox) => ({ id: generateId(bbox), bbox: bbox }));

  return (
    <Box className={`${styles.scrollableY}`} height={"70%"}>
      <h3>Bounding boxes:</h3>
      <ul>
        {bboxesWithIds &&
          bboxesWithIds.map((bboxWithId) => {
            return (
              <BboxListElement
                key={bboxWithId.id}
                bbox={bboxWithId.bbox}
                checked={selectedBboxes.includes(bboxWithId.bbox)}
              />
            );
          })}
      </ul>
    </Box>
  );
}

const BboxListElement = memo(({ bbox, checked }: BboxListElementProps) => {
  const dispatch = useDispatch();

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.checked) {
      dispatch(bboxStorageActions.selectBbox({ bbox: bbox }));
    } else {
      dispatch(bboxStorageActions.unselectBbox({ bbox: bbox }));
    }
  }

  return (
    <li className={`${styles.liNoDecorator}`}>
      <input type="checkbox" id={generateId(bbox)} checked={checked} onChange={onChange} />
      <span>
        X: {bbox.startX} <br />
        Y: {bbox.startY} <br />
        Width: {bbox.rectWidth} <br />
        Height: {bbox.rectHeight}
      </span>
      <br />
      <br />
    </li>
  );
});
