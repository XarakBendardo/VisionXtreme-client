import Sidebar from "./Sidebar";
import styles from "./MainPage.module.css";
import ImageEdit from "./ImageEdit";

export default function MainContent() {
  return (
    <div className={styles.mainContent}>
      <Sidebar />
      <ImageEdit />
    </div>
  );
}
