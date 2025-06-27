import styles from '../../styles/MainPage.module.css';

/**
 * Header component for the application.
 * @component
 */
export default function Header() {
    return (
        <header className={`${styles.header} ${styles.flexDisplay} ${styles.borderPrimaryBottom}`}>
            <h1>VisionXtreme</h1>
        </header>
    );
}
