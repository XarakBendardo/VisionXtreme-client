import Sidebar from "./Sidebar";
import styles from "./MainPage.module.css";
import ImageEdit from "./ImageEdit";
import exampleImg from "./assets/exampleImg.jpg";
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
