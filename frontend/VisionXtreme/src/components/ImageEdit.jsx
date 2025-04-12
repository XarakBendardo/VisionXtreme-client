import { useEffect, useRef, useState } from "react";
import styles from "../styles/MainPage.module.css";
import BBoxList from "./BBoxList";

const bboxMousePosition = {
  outside: "outside",
  inside: "inside",
  leftBound: "left",
  rightBound: "right",
  topBound: "top",
  bottomBound: "bottom",
};

const bboxBorderWidth = 2;

const bboxManipulationType = {
  drawNew: "create",
  resize: "resize",
};

function getClickedBboxInfo(bboxes, event) {
  const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];

  for (const bbox of bboxes) {
    if (
      mouseX < bbox.startX ||
      mouseX > bbox.startX + bbox.rectWidth ||
      mouseY < bbox.startY ||
      mouseY > bbox.startY + bbox.rectHeight
    ) {
      continue;
    }

    let bboxMousePositionInfo = {
      bbox: bbox,
    };

    const distLeft = Math.abs(mouseX - bbox.startX);
    const distRight = Math.abs(mouseX - bbox.startX - bbox.rectWidth);
    const distTop = Math.abs(mouseY - bbox.startY);
    const distBottom = Math.abs(mouseY - bbox.startY - bbox.rectHeight);
    const tolerance = 2 * bboxBorderWidth;

    if (distLeft <= tolerance) {
      bboxMousePositionInfo.xWise = bboxMousePosition.leftBound;
    } else if (distRight <= tolerance) {
      bboxMousePositionInfo.xWise = bboxMousePosition.rightBound;
    } else {
      bboxMousePositionInfo.xWise = bboxMousePosition.inside;
    }

    if (distTop <= tolerance) {
      bboxMousePositionInfo.yWise = bboxMousePosition.topBound;
    } else if (distBottom <= tolerance) {
      bboxMousePositionInfo.yWise = bboxMousePosition.bottomBound;
    } else {
      bboxMousePositionInfo.yWise = bboxMousePosition.inside;
    }

    if (
      bboxMousePositionInfo.xWise !== bboxMousePosition.inside ||
      bboxMousePositionInfo.yWise !== bboxMousePosition.inside
    ) {
      return bboxMousePositionInfo;
    }
  }
  return null;
}

function normalizeBbox(bbox) {
  let newBbox = { ...bbox };
  if (newBbox.rectWidth < 0) {
    newBbox.startX += newBbox.rectWidth;
    newBbox.rectWidth = -newBbox.rectWidth;
  }
  if (newBbox.rectHeight < 0) {
    newBbox.startY += newBbox.rectHeight;
    newBbox.rectHeight = -newBbox.rectHeight;
  }
  return newBbox;
}

export default function ImageEdit({
  currentFileNode,
  globalBboxStorage,
  addBboxToGlobalStorage,
  removeBboxFromGlobalStorage,
}) {
  const [currentImg, setCurrentImgImg] = useState(null);
  const [currentBbox, setCurrentBbox] = useState(null);
  const [currentFileNodeBboxes, setCurrentFileNodeBboxes] = useState([]);
  const canvasRef = useRef(null);
  const currentBboxManipulation = useRef({ type: null, clickedBboxInfo: null });

  useEffect(() => {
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
      setCurrentBbox(null);
    };
  }, [currentFileNode]);

  useEffect(() => {
    if (!currentFileNode.file) {
      return;
    }

    setCurrentFileNodeBboxes([...globalBboxStorage.get(currentFileNode.file.webkitRelativePath)]);
  }, [globalBboxStorage, currentFileNode]);

  useEffect(() => {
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

    ctx.strokeStyle = "blue";
    if (currentBbox !== null) {
      ctx.strokeRect(currentBbox.startX, currentBbox.startY, currentBbox.rectWidth, currentBbox.rectHeight);
    }
  }, [currentBbox, currentFileNodeBboxes, currentImg]);

  function handleMouseDown(event) {
    const clickedBboxInfo = getClickedBboxInfo(currentFileNodeBboxes, event);
    if (clickedBboxInfo === null) {
      startNewBboxDrawing(event);
    } else {
      startClickedBboxResizing(clickedBboxInfo);
    }
  }

  function startNewBboxDrawing(event) {
    currentBboxManipulation.current.type = bboxManipulationType.drawNew;
    setCurrentBbox({
      startX: event.nativeEvent.offsetX,
      startY: event.nativeEvent.offsetY,
      rectWidth: 0,
      rectHeight: 0,
    });
  }

  function startClickedBboxResizing(clickedBboxInfo) {
    currentBboxManipulation.current.type = bboxManipulationType.resize;
    currentBboxManipulation.current.clickedBboxInfo = clickedBboxInfo;
    removeBboxFromGlobalStorage(currentFileNode.file.webkitRelativePath, clickedBboxInfo.bbox);
    setCurrentBbox(clickedBboxInfo.bbox);
  }

  function handleMouseMove(event) {
    switch (currentBboxManipulation.current.type) {
      case bboxManipulationType.drawNew:
        updateNewBbox(event);
        break;
      case bboxManipulationType.resize:
        updateResizedCheckbox(event);
        break;
      default:
        break;
    }
  }

  function updateNewBbox(event) {
    setCurrentBbox((prev) => {
      return {
        ...prev,
        rectWidth: event.nativeEvent.offsetX - prev.startX,
        rectHeight: event.nativeEvent.offsetY - prev.startY,
      };
    });
  }

  function updateResizedCheckbox(event) {
    let bbox = { ...currentBbox };
    const clickedBboxInfo = currentBboxManipulation.current.clickedBboxInfo;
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

    setCurrentBbox(bbox);
  }

  function handleMouseUp() {
    switch (currentBboxManipulation.current.type) {
      case bboxManipulationType.drawNew:
        stopNewBboxDrawing();
        break;
      case bboxManipulationType.resize:
        stopClickedBboxResizing();
        break;
      default:
        break;
    }
    currentBboxManipulation.current.type = null;
  }

  function stopNewBboxDrawing() {
    addCurrentBboxToCurrentFileNode();
  }

  function stopClickedBboxResizing() {
    addCurrentBboxToCurrentFileNode();
  }

  function addCurrentBboxToCurrentFileNode() {
    const normalizedBbox = normalizeBbox(currentBbox);
    if (normalizedBbox.rectWidth > 0 && normalizedBbox.rectHeight > 0) {
      addBboxToGlobalStorage(currentFileNode.file.webkitRelativePath, normalizedBbox);
      setCurrentBbox(normalizedBbox);
    } else {
      setCurrentBbox(null);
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
