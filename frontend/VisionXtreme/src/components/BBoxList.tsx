import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { Bbox } from "../utils/BBox";
import { BboxStorageAction } from "../utils/BboxStorage";
import styles from "../styles/MainPage.module.css";

type BboxListProps = {
  currentFileNodeBboxes: Bbox[];
  setSelectedBboxes: React.Dispatch<React.SetStateAction<Bbox[]>>;
};

type BboxListElementProps = {
  bbox: Bbox;
  selectBbox: (bbox: Bbox) => void;
  unselectBbox: (bbox: Bbox) => void;
};

/**
 * Renders a list of bounding boxes for the currently selected file node.
 *
 * @component
 * @param currentFileNodeBboxes - Array of Bbox objects to render.
 * @returns A React component displaying a list of bounding box details.
 */
export default function BboxList({ currentFileNodeBboxes, setSelectedBboxes }: BboxListProps) {
  const [bboxesWithIds, setBboxesWithIds] = useState<{ id: string; bbox: Bbox }[]>([]);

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

  function selectBbox(bbox: Bbox) {
    setSelectedBboxes((prev: Bbox[]) => {
      const updated = prev.includes(bbox) ? prev : [...prev, bbox];
      console.log(updated);
      return updated;
    });
  }

  function unselectBbox(bbox: Bbox) {
    setSelectedBboxes((prev) => {
      const updated = prev.filter((b) => b !== bbox);
      console.log(updated);
      return updated;
    });
  }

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
                selectBbox={selectBbox}
                unselectBbox={unselectBbox}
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
function BboxListElement({ bbox, selectBbox, unselectBbox }: BboxListElementProps) {
  function handleClick(event: React.MouseEvent<HTMLInputElement>) {
    if (event.currentTarget.checked) {
      selectBbox(bbox);
      console.log(bbox);
    } else {
      unselectBbox(bbox);
    }
  }

  return (
    <li className={`${styles.liNoDecorator}`}>
      <input type="checkbox" onClick={handleClick} />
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
