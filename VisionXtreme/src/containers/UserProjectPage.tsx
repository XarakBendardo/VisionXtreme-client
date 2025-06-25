import Header from "../components/Header";
import MainContent from "../components/MainContent";
import styles from "../styles/MainPage.module.css";

function UserProjectPage() {
  return (
    <div className={`${styles.fullParentHeight} ${styles.flexDisplay} ${styles.flexDirColumn}`}>
      <Header />
      <MainContent />
    </div>
  );
}

export default UserProjectPage;
