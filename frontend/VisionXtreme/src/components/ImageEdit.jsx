import styles from "../styles/MainPage.module.css";

export default function ImageEdit({ currentImg }) {
  return (
    <div className={styles.imageEdit}>
      <img src={currentImg} />
    </div>
  );
}
