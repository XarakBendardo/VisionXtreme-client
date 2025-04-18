import { Bbox } from "../utils/BBox";
import styles from "../styles/MainPage.module.css";

type BboxListProps = {
  currentFileNodeBboxes: Bbox[];
};

type BboxListElementProps = {
  bbox: Bbox;
};

/**
 * Renders a list of bounding boxes for the currently selected file node.
 *
 * @component
 * @param currentFileNodeBboxes - Array of Bbox objects to render.
 * @returns A React component displaying a list of bounding box details.
 */
export default function BBoxList({ currentFileNodeBboxes }: BboxListProps) {
  return (
    <div className={styles.BBoxList}>
      <h3>Bounding boxes:</h3>
      <ul>
        {currentFileNodeBboxes &&
          currentFileNodeBboxes.map((bbox, index) => {
            return <BBoxListElement key={index} bbox={bbox} />;
          })}
      </ul>
    </div>
  );
}

/**
 * Displays the details of a single bounding box.
 *
 * @component
 * @param bbox - The Bbox object to display.
 * @returns A list item containing the bounding box coordinates and size.
 */
function BBoxListElement({ bbox }: BboxListElementProps) {
  return (
    <li>
      <span>
        X: {bbox.startX} <br />
        Y: {bbox.startY} <br />
        Width: {bbox.rectWidth} <br />
        Height: {bbox.rectHeight}
      </span>
    </li>
  );
}
