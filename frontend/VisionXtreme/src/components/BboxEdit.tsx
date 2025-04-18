import BboxList from "./BboxList";
import { Bbox } from "../utils/BBox";
import styles from "../styles/MainPage.module.css";
import BboxEditOptions from "./BBoxEditOptions";

type BboxEditProps = {
  currentFileNodeBboxes: Bbox[];
};

export default function BboxEdit({ currentFileNodeBboxes }: BboxEditProps) {
  return (
    <>
      <BboxList currentFileNodeBboxes={currentFileNodeBboxes} />
      <BboxEditOptions />
    </>
  );
}
