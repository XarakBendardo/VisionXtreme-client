import styles from "./MainPage.module.css";
import exampleImg from "./assets/exampleImg.jpg";

export default function ImageEdit() {
  return (
    <div className={styles.imageEdit}>
      <img src={exampleImg} />
    </div>
  );
}
