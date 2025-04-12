import { useEffect, useRef, useState } from "react";
import styles from "../styles/MainPage.module.css";
import BBoxList from "./BBoxList";
import {
  Bbox,
  bboxMousePosition,
  getClickedBboxInfo,
  normalizeBbox,
  BboxManipulation,
  ClickedMousePositionBboxInfo,
  bboxManipulationType,
} from "../utils/BBox";

const bboxBorderWidth = 2;

export default function ImageEdit({
  currentFileNode,
  globalBboxStorage,
  addBboxToGlobalStorage,
  modifyBboxInGlobalStorage,
  removeBboxFromGlobalStorage,
}) {
  const [currentImg, setCurrentImgImg] = useState(null);
  const [currentFileNodeBboxes, setCurrentFileNodeBboxes] = useState([]);
  const canvasRef = useRef(null);
  const currentBboxManipulation = useRef(new BboxManipulation());

  useEffect(loadCurrentFileNodeData, [currentFileNode]);
  useEffect(updateCurrentFileNodeBboxes, [globalBboxStorage, currentFileNode]);
  useEffect(redrawCanvas, [currentFileNodeBboxes, currentImg]);

  function loadCurrentFileNodeData() {
    const currentImgSource = currentFileNode.file;
    if (!currentImgSource) {
      return;
    }

    const canvas = canvasRef.current;

    const img = new Image();
    img.src = URL.createObjectURL(currentImgSource);
    img.onload = () => {
      setCurrentImgImg(img);
      canvas.width = img.width;
      canvas.height = img.height;
      currentBboxManipulation.current.type = null;
    };
  }

  function updateCurrentFileNodeBboxes() {
    if (currentFileNode.file) {
      setCurrentFileNodeBboxes([...globalBboxStorage.get(currentFileNode.filePath)]);
    }
  }

  function redrawCanvas() {
    if (currentFileNodeBboxes === null) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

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

  function handleMouseDown(event) {
    const clickedBboxInfo = getClickedBboxInfo(currentFileNodeBboxes, event, 2 * bboxBorderWidth);
    if (clickedBboxInfo === null) {
      startNewBboxDrawing(event);
    } else {
      startClickedBboxResizing(clickedBboxInfo);
    }
  }

  function startNewBboxDrawing(event) {
    const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
    const bbox = new Bbox(mouseX, mouseY);

    currentBboxManipulation.current.type = bboxManipulationType.drawNew;
    currentBboxManipulation.current.clickedBboxInfo = new ClickedMousePositionBboxInfo(
      bbox,
      bboxMousePosition.rightBound,
      bboxMousePosition.bottomBound
    );
  }

  function startClickedBboxResizing(clickedBboxInfo) {
    currentBboxManipulation.current.type = bboxManipulationType.resize;
    currentBboxManipulation.current.clickedBboxInfo = clickedBboxInfo;
  }

  function handleMouseMove(event) {
    switch (currentBboxManipulation.current.type) {
      case bboxManipulationType.drawNew:
      case bboxManipulationType.resize:
        resizeCurrentBbox(event);
        break;
      default:
        break;
    }
  }

  function resizeCurrentBbox(event) {
    // Add the new bbox only after it has a non-zero size. Prevents adding empty bboxes on every click at the canvas.
    if (currentBboxManipulation.current.type === bboxManipulationType.drawNew) {
      addBboxToGlobalStorage(currentFileNode.filePath, currentBboxManipulation.current.getBbox());
      currentBboxManipulation.current.type = bboxManipulationType.resize;
    }

    const clickedBboxInfo = currentBboxManipulation.current.clickedBboxInfo;
    let bbox = Bbox.fromOther(clickedBboxInfo.bbox);
    const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];

    // X-wise bbox size manipulation
    if (clickedBboxInfo.xWise === bboxMousePosition.leftBound) {
      const offsetX = mouseX - bbox.startX;
      bbox.startX = mouseX;
      bbox.rectWidth -= offsetX;
    } else if (clickedBboxInfo.xWise === bboxMousePosition.rightBound) {
      bbox.rectWidth = mouseX - bbox.startX;
    }

    // Y-wise bbox size manipulation
    if (clickedBboxInfo.yWise === bboxMousePosition.topBound) {
      const offsetY = mouseY - bbox.startY;
      bbox.startY = mouseY;
      bbox.rectHeight -= offsetY;
    } else if (clickedBboxInfo.yWise === bboxMousePosition.bottomBound) {
      bbox.rectHeight = mouseY - bbox.startY;
    }

    applyBboxModificationsInGlobalStorage(bbox);
  }

  function applyBboxModificationsInGlobalStorage(newBbox) {
    modifyBboxInGlobalStorage(currentFileNode.filePath, currentBboxManipulation.current.getBbox(), newBbox);
    currentBboxManipulation.current.setBbox(newBbox);
  }

  function handleMouseUp() {
    switch (currentBboxManipulation.current.type) {
      case bboxManipulationType.drawNew:
      case bboxManipulationType.resize:
        checkCurrentBboxAfterModifications();
        break;
      default:
        break;
    }
    currentBboxManipulation.current.type = null;
  }

  function checkCurrentBboxAfterModifications() {
    const bbox = currentBboxManipulation.current.getBbox();
    if (bbox.rectWidth === 0 || bbox.rectHeight === 0) {
      removeBboxFromGlobalStorage(currentFileNode.filePath, bbox);
      currentBboxManipulation.current.setBbox(null);
    } else {
      const normalizedBbox = normalizeBbox(currentBboxManipulation.current.getBbox());
      applyBboxModificationsInGlobalStorage(normalizedBbox);
    }
  }

  return (
    <div className={styles.imageEdit}>
      <div className={styles.canvasWrapper}>
        <canvas ref={canvasRef} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} />
      </div>
      <BBoxList currentFileNodeBboxes={currentFileNodeBboxes} />
    </div>
  );
}
