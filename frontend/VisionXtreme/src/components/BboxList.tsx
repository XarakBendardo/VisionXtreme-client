import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store/store";
import { v4 as uuidv4 } from "uuid";
import { Bbox } from "../utils/Bbox";
import { selectBbox, unselectBbox } from "../store/current_filenode/currentFileNodeSlice";
import styles from "../styles/MainPage.module.css";

type BboxListElementProps = {
  bbox: Bbox;
  checked: boolean;
};

/**
 * Renders a list of bounding boxes for the currently selected file node.
 *
 * @component
 * @param currentFileNodeBboxes - Array of Bbox objects to render.
 * @returns A React component displaying a list of bounding box details.
 */
export default function BboxList() {
  const [bboxesWithIds, setBboxesWithIds] = useState<{ id: string; bbox: Bbox }[]>([]);
  const currentFileNodeBboxes = useSelector((state: RootState) => state.currentFileNode.bboxes);
  const selectedBboxes = useSelector((state: RootState) => state.currentFileNode.selectedBboxes);

  useEffect(() => {
    setBboxesWithIds(
      currentFileNodeBboxes.map((bbox) => {
        return {
          id: uuidv4(),
          bbox: bbox,
        };
      })
    );
  }, [currentFileNodeBboxes]);

  return (
    <Box className={`${styles.scrollableY}`} height={"70%"}>
      <h3>Bounding boxes:</h3>
      <ul>
        {bboxesWithIds &&
          bboxesWithIds.map((bboxWithId, index) => {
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

/**
 * Displays the details of a single bounding box.
 *
 * @component
 * @param bbox - The Bbox object to display.
 * @returns A list item containing the bounding box coordinates and size.
 */
function BboxListElement({ bbox, checked }: BboxListElementProps) {
  const dispatch = useDispatch();

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.checked) {
      dispatch(selectBbox({ bbox: bbox }));
    } else {
      dispatch(unselectBbox({ bbox: bbox }));
    }
  }

  return (
    <li className={`${styles.liNoDecorator}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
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
}
