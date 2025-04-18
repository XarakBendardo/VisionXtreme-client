import BboxList from "./BboxList";
import { Bbox } from "../utils/BBox";
import styles from "../styles/MainPage.module.css";
import BboxEditOptions from "./BBoxEditOptions";

type BboxEditProps = {
  currentFileNodeBboxes: Bbox[];
};

export default function BboxEdit({ currentFileNodeBboxes }: BboxEditProps) {
  return (
    <div className={styles.bboxEdit}>
      <BboxList currentFileNodeBboxes={currentFileNodeBboxes} />
      <BboxEditOptions />
    </div>
  );
}
