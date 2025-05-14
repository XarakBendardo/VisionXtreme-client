import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Grid from "@mui/material/Grid";
import styles from "../styles/MainPage.module.css";
import { Bbox, bboxMousePosition, getClickedBboxInfo, normalizeBbox, ClickedBboxInfo } from "../utils/Bbox";
import BboxEdit from "./BboxEdit";
import { RootState } from "../store/store";
import { addBbox as addBboxToGlobalStorage, replaceBbox, removeBbox } from "../store/bbox_storage/bboxStorageSlice";
import {
  addBboxToCurrentFileNode,
  replaceBboxInCurrentFileNode,
  removeBboxFromCurrentFileNode,
} from "../store/current_filenode/currentFileNodeSlice";
import { remove } from "lodash";

const bboxBorderWidth = 2;

/**
 * Component for editing bounding boxes over an image.
 *
 * @component
 * @param currentFileNode - The currently selected file node containing the image.
 * @param globalBboxStorage - The global storage for bounding boxes.
 * @param addBboxToGlobalStorage - Function to add a bounding box to global storage.
 * @param modifyBboxInGlobalStorage - Function to replace a bounding box with a new one in global storage.
 * @param removeBboxFromGlobalStorage - Function to remove a bounding box from global storage.
 */
export default function ImageEdit() {
  console.log("ImageEdit component rendered");
  const [currentImg, setCurrentImg] = useState<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const currentBboxInfo = useRef<ClickedBboxInfo>(new ClickedBboxInfo());

  const dispatch = useDispatch();
  const currentFileNode = useSelector((state: RootState) => state.currentFileNode);
  const currentFileNodeBboxes = useSelector((state: RootState) => state.currentFileNode.bboxes);
  const globalBboxStorage = useSelector((state: RootState) => state.bboxStorage.storage);

  useEffect(loadCurrentFileNodeData, [currentFileNode.fileURL]);
  useEffect(redrawCanvas, [currentFileNodeBboxes, currentImg]);

  /** Loads image data and sets canvas dimensions. */
  function loadCurrentFileNodeData(): void {
    if (currentFileNode.fileURL === "") {
      return;
    }

    const canvas = canvasRef.current;
    const img = new Image();
    img.src = currentFileNode.fileURL;
    img.onload = () => {
      setCurrentImg(img);
      canvas.width = img.width;
      canvas.height = img.height;
    };
  }

  /** Clears and redraws the canvas with the image and bounding boxes. */
  function redrawCanvas(): void {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (currentImg) {
        ctx.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
      }

      ctx.strokeStyle = "red";
      ctx.lineWidth = bboxBorderWidth;
      for (let bbox of currentFileNodeBboxes) {
        ctx.strokeRect(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
      }
    }
  }

  function handleMouseDown(event: React.MouseEvent<HTMLCanvasElement>): void {
    const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
    const clickedBboxInfo = getClickedBboxInfo(currentFileNodeBboxes, mouseX, mouseY, 2 * bboxBorderWidth);
    if (clickedBboxInfo.bbox === null) {
      startNewBboxDrawing(event);
    } else {
      startClickedBboxResizing(clickedBboxInfo);
    }
  }

  /** Creates a new ClickedBboxInfo instance and saves it in `currentBboxInfo`.
   * This function does not add the newly created bbox to global storage to avoid adding bboxes of size 0.*/
  function startNewBboxDrawing(event: React.MouseEvent<HTMLCanvasElement>): void {
    const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
    const bbox = {
      startX: mouseX,
      startY: mouseY,
      rectWidth: 0,
      rectHeight: 0,
    };
    currentBboxInfo.current = new ClickedBboxInfo(bbox, bboxMousePosition.rightBound, bboxMousePosition.bottomBound);
  }

  /** Begins resizing an existing bounding box. */
  function startClickedBboxResizing(clickedBboxInfo: ClickedBboxInfo): void {
    currentBboxInfo.current = clickedBboxInfo;
  }

  /** Handles resizing of the current bbox as mouse moves.
   * Adds a newly created bbox to global storage on its first resize.
   */
  function handleMouseMove(event: React.MouseEvent<HTMLCanvasElement>): void {
    const currentBbox = currentBboxInfo.current.bbox;
    if (currentBbox) {
      if (currentBboxInfo.current.isNew) {
        dispatch(addBboxToCurrentFileNode({ bbox: currentBbox }));
        currentBboxInfo.current.isNew = false;
      }
      const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
      resizeCurrentBbox(currentBbox, mouseX, mouseY);
    }
  }

  /** Calculates and applies the new size of the bounding box based on mouse movement. */
  function resizeCurrentBbox(currentBbox: Bbox, mouseX: number, mouseY: number): void {
    let newBbox = {
      ...currentBbox,
    };

    if (currentBboxInfo.current.mousePosXWise === bboxMousePosition.leftBound) {
      const offsetX = mouseX - newBbox.startX;
      newBbox.startX = mouseX;
      newBbox.rectWidth -= offsetX;
    } else if (currentBboxInfo.current.mousePosXWise === bboxMousePosition.rightBound) {
      newBbox.rectWidth = mouseX - newBbox.startX;
    }

    if (currentBboxInfo.current.mousePosYWise === bboxMousePosition.topBound) {
      const offsetY = mouseY - newBbox.startY;
      newBbox.startY = mouseY;
      newBbox.rectHeight -= offsetY;
    } else if (currentBboxInfo.current.mousePosYWise === bboxMousePosition.bottomBound) {
      newBbox.rectHeight = mouseY - newBbox.startY;
    }

    dispatch(replaceBboxInCurrentFileNode({ oldBbox: currentBbox, newBbox: newBbox }));
    currentBboxInfo.current.bbox = newBbox;
  }

  /** Finalizes the current bbox editing. */
  function handleMouseUp() {
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
  }

  /** Removes zero-sized bboxes or normalizes valid ones. Applies the modifications in global storage.*/
  function checkCurrentBboxAfterModifications(modifiedBbox: Bbox) {
    if (modifiedBbox.rectWidth === 0 || modifiedBbox.rectHeight === 0) {
      dispatch(removeBboxFromCurrentFileNode({ bbox: modifiedBbox }));
    } else {
      const normalizedBbox = normalizeBbox(modifiedBbox);
      dispatch(replaceBboxInCurrentFileNode({ oldBbox: modifiedBbox, newBbox: normalizedBbox }));
    }
  }

  /** Cancels bbox editing when the mouse leaves the canvas. */
  function handleMouseLeave() {
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
    currentBboxInfo.current.isNew = false;
  }

  return (
    <Grid container className={`${styles.flexDisplay} ${styles.fullParentHeight}`}>
      <Grid className={`${styles.scrollable} ${styles.fullParentHeight}`} size={10}>
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        />
      </Grid>
      <Grid size={2} className={`${styles.fullParentHeight} ${styles.flexDisplay} ${styles.flexDirColumn}`}>
        <BboxEdit />
      </Grid>
    </Grid>
  );
}
