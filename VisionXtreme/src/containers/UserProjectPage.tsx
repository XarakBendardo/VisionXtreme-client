import Header from '../components/project_page/Header';
import MainContent from '../components/project_page/MainContent';
import styles from '../styles/MainPage.module.css';

function UserProjectPage() {
    return (
        <div className={`${styles.fullParentHeight} ${styles.flexDisplay} ${styles.flexDirColumn}`}>
            <Header />
            <MainContent />
        </div>
    );
}

export default UserProjectPage;
