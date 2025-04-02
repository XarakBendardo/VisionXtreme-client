import Sidebar from "./Sidebar";
import styles from "../styles/MainPage.module.css";
import ImageEdit from "./ImageEdit";
import { useState } from "react";

export default function MainContent() {
  const [currentImg, setCurrentImg] = useState(null);
  return (
    <div className={styles.mainContent}>
      <Sidebar setCurrentImg={setCurrentImg} />
      <ImageEdit currentImg={currentImg} />
    </div>
  );
}
