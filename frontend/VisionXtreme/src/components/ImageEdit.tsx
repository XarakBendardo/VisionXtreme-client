import { useEffect, useRef, useState } from "react";
import styles from "../styles/MainPage.module.css";
import BBoxList from "./BBoxList";
import { FileNode } from "../utils/FileNode";
import {
  Bbox,
  bboxMousePosition,
  getClickedBboxInfo,
  normalizeBbox,
  ClickedBboxMousePositionInfo,
} from "../utils/BBox";

type ImageEditProps = {
  currentFileNode: FileNode;
  globalBboxStorage: Map<string, Bbox[]>;
  addBboxToGlobalStorage: (filePath: string, bbox: Bbox) => void;
  modifyBboxInGlobalStorage: (filePath: string, oldBbox: Bbox, newBbox: Bbox) => void;
  removeBboxFromGlobalStorage: (filePath: string, bbox: Bbox) => void;
};

const bboxBorderWidth = 2;

export default function ImageEdit({
  currentFileNode,
  globalBboxStorage,
  addBboxToGlobalStorage,
  modifyBboxInGlobalStorage: replaceBboxInGlobalStorage,
  removeBboxFromGlobalStorage,
}: ImageEditProps) {
  const [currentImg, setCurrentImg] = useState<HTMLImageElement | null>(null);
  const [currentFileNodeBboxes, setCurrentFileNodeBboxes] = useState<Bbox[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const currentBboxInfo = useRef<ClickedBboxMousePositionInfo>(new ClickedBboxMousePositionInfo());
  const isDrawingNewBbox = useRef<boolean>(false);

  useEffect(loadCurrentFileNodeData, [currentFileNode]);
  useEffect(updateCurrentFileNodeBboxes, [globalBboxStorage, currentFileNode]);
  useEffect(redrawCanvas, [currentFileNodeBboxes, currentImg]);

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

  function updateCurrentFileNodeBboxes(): void {
    if (currentFileNode.type === "dir") {
      return;
    }
    const nodeBboxes = globalBboxStorage.get(currentFileNode.filePath) || [];
    setCurrentFileNodeBboxes([...nodeBboxes]);
  }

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

  function startNewBboxDrawing(event: React.MouseEvent<HTMLCanvasElement>): void {
    const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
    const bbox = new Bbox(mouseX, mouseY);

    currentBboxInfo.current = new ClickedBboxMousePositionInfo(
      bbox,
      bboxMousePosition.rightBound,
      bboxMousePosition.bottomBound
    );
    isDrawingNewBbox.current = true;
  }

  function startClickedBboxResizing(clickedBboxInfo: ClickedBboxMousePositionInfo): void {
    currentBboxInfo.current = clickedBboxInfo;
  }

  function handleMouseMove(event: React.MouseEvent<HTMLCanvasElement>): void {
    const currentBbox = currentBboxInfo.current.bbox;
    if (currentBbox) {
      const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
      resizeCurrentBbox(currentBbox, mouseX, mouseY);
    }
  }

  function resizeCurrentBbox(currentBbox: Bbox, mouseX: number, mouseY: number): void {
    // Add the new bbox only after it has a non-zero size. Prevents adding empty bboxes on every click at the canvas.
    if (isDrawingNewBbox.current) {
      addBboxToGlobalStorage(currentFileNode.filePath, currentBbox);
      isDrawingNewBbox.current = false;
    }
    let bbox = Bbox.fromOther(currentBbox);

    // X-wise bbox size manipulation
    if (currentBboxInfo.current.xWise === bboxMousePosition.leftBound) {
      const offsetX = mouseX - bbox.startX;
      bbox.startX = mouseX;
      bbox.rectWidth -= offsetX;
    } else if (currentBboxInfo.current.xWise === bboxMousePosition.rightBound) {
      bbox.rectWidth = mouseX - bbox.startX;
    }

    // Y-wise bbox size manipulation
    if (currentBboxInfo.current.yWise === bboxMousePosition.topBound) {
      const offsetY = mouseY - bbox.startY;
      bbox.startY = mouseY;
      bbox.rectHeight -= offsetY;
    } else if (currentBboxInfo.current.yWise === bboxMousePosition.bottomBound) {
      bbox.rectHeight = mouseY - bbox.startY;
    }

    applyBboxModificationsInGlobalStorage(bbox);
  }

  function applyBboxModificationsInGlobalStorage(newBbox: Bbox) {
    const currentBbox = currentBboxInfo.current.bbox;
    if (currentBbox) {
      replaceBboxInGlobalStorage(currentFileNode.filePath, currentBbox, newBbox);
      currentBboxInfo.current.bbox = newBbox;
    }
  }

  function handleMouseUp() {
    isDrawingNewBbox.current = false;
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
  }

  function checkCurrentBboxAfterModifications(modifiedBbox: Bbox) {
    if (modifiedBbox.rectWidth === 0 || modifiedBbox.rectHeight === 0) {
      removeBboxFromGlobalStorage(currentFileNode.filePath!, modifiedBbox);
    } else {
      const normalizedBbox = normalizeBbox(modifiedBbox);
      applyBboxModificationsInGlobalStorage(normalizedBbox);
    }
  }

  function handleMouseLeave() {
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
    isDrawingNewBbox.current = false;
  }

  return (
    <div className={styles.imageEdit}>
      <div className={styles.canvasWrapper}>
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        />
      </div>
      <BBoxList currentFileNodeBboxes={currentFileNodeBboxes} />
    </div>
  );
}
