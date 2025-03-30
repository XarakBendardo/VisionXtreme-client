import "./App.css";
import Header from "./Header";
import MainContent from "./MainContent";
import styles from "./MainPage.module.css";

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <MainContent />
    </div>
  );
}

export default App;
