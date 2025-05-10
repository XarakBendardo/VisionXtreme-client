import { useReducer, useState } from "react";
import Grid from "@mui/material/Grid";
import styles from "../styles/MainPage.module.css";
import Sidebar from "./Sidebar";
import ImageEdit from "./ImageEdit";
import { FileNode } from "../utils/FileNode";
import { Bbox } from "../utils/Bbox";
import { useDispatch } from "react-redux";

/**
 * The main content area of the application, combining a sidebar and an image editing component.
 *
 * @component
 */
export default function MainContent() {
  return (
    <Grid container height={"90%"}>
      <Grid className={`${styles.fullParentHeight} ${styles.borderPrimaryRight} ${styles.scrollable}`} size={2}>
        <Sidebar />
      </Grid>
      <Grid size={10} className={`${styles.fullParentHeight}`}>
        <ImageEdit />
      </Grid>
    </Grid>
  );
}
