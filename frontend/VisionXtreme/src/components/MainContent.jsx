import Sidebar from "./Sidebar";
import styles from "../styles/MainPage.module.css";
import ImageEdit from "./ImageEdit";
import BBoxList from "./BBoxList";
import { useRef, useState } from "react";

export default function MainContent() {
  const [currentImg, setCurrentImg] = useState(null);
  const currentFileNode = useRef(null);
  return (
    <div className={styles.mainContent}>
      <Sidebar setCurrentImg={setCurrentImg} currentFileNode={currentFileNode} />
      <ImageEdit currentImg={currentImg} currentFileNode={currentFileNode} />
      <BBoxList currentFileNode={currentFileNode} />
    </div>
  );
}
