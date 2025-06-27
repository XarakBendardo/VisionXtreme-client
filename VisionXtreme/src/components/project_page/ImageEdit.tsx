import Grid from '@mui/material/Grid';
import styles from '../../styles/MainPage.module.css';
import BboxEdit from './BboxEdit';
import ImgCanvas from './ImgCanvas';

export default function ImageEdit() {
    return (
        <Grid container className={`${styles.flexDisplay} ${styles.fullParentHeight}`}>
            <Grid className={`${styles.scrollable} ${styles.fullParentHeight}`} size={10}>
                <ImgCanvas />
            </Grid>
            <Grid size={2} className={`${styles.fullParentHeight} ${styles.flexDisplay} ${styles.flexDirColumn}`}>
                <BboxEdit />
            </Grid>
        </Grid>
    );
}
