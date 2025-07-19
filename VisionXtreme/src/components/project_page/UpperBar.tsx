import styles from "../../styles/MainPage.module.css";
import { LargeHeader } from "../common/Header";

/**
 * Header component for the application.
 * @component
 */
export default function UpperBar() {
    return (
        <header className={`${styles.header} ${styles.flexDisplay}`}>
            <LargeHeader>VisionXtreme</LargeHeader>
        </header>
    );
}
