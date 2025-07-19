import styles from "../../styles/MainPage.module.css";

/**
 * Header component for the application.
 * @component
 */
export default function UpperBar() {
    return (
        <header className={`${styles.header} ${styles.flexDisplay}`}>
            <h1>VisionXtreme</h1>
        </header>
    );
}
