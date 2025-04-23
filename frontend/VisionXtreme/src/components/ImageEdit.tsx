import { useEffect, useRef, useState } from "react";
import Grid from "@mui/material/Grid";
import styles from "../styles/MainPage.module.css";
import { FileNode } from "../utils/FileNode";
import { Bbox, bboxMousePosition, getClickedBboxInfo, normalizeBbox, ClickedBboxInfo } from "../utils/Bbox";
import BboxEdit from "./BboxEdit";
import { BboxStorageAction } from "../utils/BboxStorage";

type ImageEditProps = {
  currentFileNode: FileNode;
  globalBboxStorage: Map<string, Bbox[]>;
  dispatchGlobalBboxStorage: React.ActionDispatch<[action: BboxStorageAction]>;
};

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
export default function ImageEdit({ currentFileNode, globalBboxStorage, dispatchGlobalBboxStorage }: ImageEditProps) {
  const [currentImg, setCurrentImg] = useState<HTMLImageElement | null>(null);
  const [currentFileNodeBboxes, setCurrentFileNodeBboxes] = useState<Bbox[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const currentBboxInfo = useRef<ClickedBboxInfo>(new ClickedBboxInfo());

  useEffect(loadCurrentFileNodeData, [currentFileNode]);
  useEffect(updateCurrentFileNodeBboxes, [globalBboxStorage, currentFileNode]);
  useEffect(redrawCanvas, [currentFileNodeBboxes, currentImg]);

  /** Loads image data and sets canvas dimensions. */
  function loadCurrentFileNodeData(): void {
    if (currentFileNode.type === "dir") {
      return;
    }

    const canvas = canvasRef.current;
    const currentImgSource = currentFileNode.file;
    const img = new Image();
    img.src = URL.createObjectURL(currentImgSource);
    img.onload = () => {
      setCurrentImg(img);
      canvas.width = img.width;
      canvas.height = img.height;
    };
  }

  /** Sets current bboxes to bboxes saved in global storage. */
  function updateCurrentFileNodeBboxes(): void {
    if (currentFileNode.type === "dir") {
      return;
    }

    const nodeBboxes = globalBboxStorage.get(currentFileNode.filePath) || [];
    setCurrentFileNodeBboxes([...nodeBboxes]);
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
    const bbox = new Bbox(mouseX, mouseY);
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
        dispatchGlobalBboxStorage({
          type: "add_bbox",
          data: { filePath: currentFileNode.filePath, bbox: currentBbox },
        });
        currentBboxInfo.current.isNew = false;
      }
      const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
      resizeCurrentBbox(currentBbox, mouseX, mouseY);
    }
  }

  /** Calculates and applies the new size of the bounding box based on mouse movement. */
  function resizeCurrentBbox(currentBbox: Bbox, mouseX: number, mouseY: number): void {
    let bbox = Bbox.fromOther(currentBbox);

    if (currentBboxInfo.current.mousePosXWise === bboxMousePosition.leftBound) {
      const offsetX = mouseX - bbox.startX;
      bbox.startX = mouseX;
      bbox.rectWidth -= offsetX;
    } else if (currentBboxInfo.current.mousePosXWise === bboxMousePosition.rightBound) {
      bbox.rectWidth = mouseX - bbox.startX;
    }

    if (currentBboxInfo.current.mousePosYWise === bboxMousePosition.topBound) {
      const offsetY = mouseY - bbox.startY;
      bbox.startY = mouseY;
      bbox.rectHeight -= offsetY;
    } else if (currentBboxInfo.current.mousePosYWise === bboxMousePosition.bottomBound) {
      bbox.rectHeight = mouseY - bbox.startY;
    }

    applyBboxModificationsInGlobalStorage(bbox);
  }

  /** Replaces old version of the bbox (stored in `currentBboxInfo`) with a modified one and
   * updates `currentBboxInfo` to store the modified bbox.
   */
  function applyBboxModificationsInGlobalStorage(newBbox: Bbox) {
    const currentBbox = currentBboxInfo.current.bbox;
    if (currentBbox) {
      dispatchGlobalBboxStorage({
        type: "replace_bbox",
        data: { filePath: currentFileNode.filePath, oldBbox: currentBbox, newBbox: newBbox },
      });
      currentBboxInfo.current.bbox = newBbox;
    }
  }

  /** Finalizes the current bbox editing. */
  function handleMouseUp() {
    currentBboxInfo.current.isNew = false;
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
  }

  /** Removes zero-sized bboxes or normalizes valid ones. Applies the modifications in global storage.*/
  function checkCurrentBboxAfterModifications(modifiedBbox: Bbox) {
    if (modifiedBbox.rectWidth === 0 || modifiedBbox.rectHeight === 0) {
      dispatchGlobalBboxStorage({
        type: "remove_bbox",
        data: { filePath: currentFileNode.filePath, bbox: modifiedBbox },
      });
    } else {
      const normalizedBbox = normalizeBbox(modifiedBbox);
      applyBboxModificationsInGlobalStorage(normalizedBbox);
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
        <BboxEdit
          currentFileNodeFilePath={currentFileNode.type === "file" ? currentFileNode.filePath : ""}
          currentFileNodeBboxes={currentFileNodeBboxes}
          dispatchGlobalBboxStorage={dispatchGlobalBboxStorage}
        />
      </Grid>
    </Grid>
  );
}
