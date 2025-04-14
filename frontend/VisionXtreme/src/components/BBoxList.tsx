import { Bbox } from "../utils/BBox";
import styles from "../styles/MainPage.module.css";

type BboxListProps = {
  currentFileNodeBboxes: Bbox[];
};

type BboxListElementProps = {
  bbox: Bbox;
};

export default function BBoxList({ currentFileNodeBboxes }: BboxListProps) {
  return (
    <div className={styles.BBoxList}>
      <h3>Bouding boxes:</h3>
      <ul>
        {currentFileNodeBboxes &&
          currentFileNodeBboxes.map((bbox, index) => {
            return <BBoxListElement key={index} bbox={bbox} />;
          })}
      </ul>
    </div>
  );
}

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
