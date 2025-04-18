import { JSX } from "react";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import styles from "../styles/MainPage.module.css";

/**
 * The main application component.
 */
function App() {
  return (
    <div className={styles.container}>
      <Header />
      <MainContent />
    </div>
  );
}

export default App;
