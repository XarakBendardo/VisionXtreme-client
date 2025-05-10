import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { v4 as uuidv4 } from "uuid";
import { Bbox } from "../utils/Bbox";
import { SelectedBboxesAction } from "./BboxEdit";
import styles from "../styles/MainPage.module.css";

type BboxListProps = {
  selectedBboxes: Bbox[];
  dispatchSelectedBboxes: React.ActionDispatch<[action: SelectedBboxesAction]>;
};

type BboxListElementProps = {
  bbox: Bbox;
  checked: boolean;
  dispatchSelectedBboxes: React.ActionDispatch<[action: SelectedBboxesAction]>;
};

/**
 * Renders a list of bounding boxes for the currently selected file node.
 *
 * @component
 * @param currentFileNodeBboxes - Array of Bbox objects to render.
 * @returns A React component displaying a list of bounding box details.
 */
export default function BboxList({ selectedBboxes, dispatchSelectedBboxes }: BboxListProps) {
  const [bboxesWithIds, setBboxesWithIds] = useState<{ id: string; bbox: Bbox }[]>([]);
  const currentFileNodeBboxes = useSelector((state: RootState) => state.currentFileNode.bboxes);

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
                dispatchSelectedBboxes={dispatchSelectedBboxes}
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
function BboxListElement({ bbox, checked, dispatchSelectedBboxes }: BboxListElementProps) {
  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.checked) {
      dispatchSelectedBboxes({ type: "select", bbox: bbox });
    } else {
      dispatchSelectedBboxes({ type: "unselect", bbox: bbox });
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
