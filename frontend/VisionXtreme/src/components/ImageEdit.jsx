import { useEffect, useRef } from "react";
import styles from "../styles/MainPage.module.css";

const mouseButtons = {
  left: 0,
  middle: 1,
  right: 2,
};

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
  if (bbox.rectWidth < 0) {
    bbox.startX += bbox.rectWidth;
    bbox.rectWidth = -bbox.rectWidth;
  }
  if (bbox.rectHeight < 0) {
    bbox.startY += bbox.rectHeight;
    bbox.rectHeight = -bbox.rectHeight;
  }
}

export default function ImageEdit({ currentImg, currentFileNode }) {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const currentBboxManipulation = useRef({ type: null, bbox: null, clickedBboxInfo: null });

  useEffect(() => {
    if (!currentImg) {
      return;
    }

    const canvas = canvasRef.current;

    const img = new Image();
    img.src = currentImg;
    img.onload = () => {
      imageRef.current = img;
      canvas.width = img.width;
      canvas.height = img.height;
      currentBboxManipulation.current.type = null;
      currentBboxManipulation.current.bbox = null;
      redrawCanvas();
    };
  }, [currentImg]);

  function redrawCanvas() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (imageRef.current) {
      ctx.drawImage(imageRef.current, 0, 0, canvas.width, canvas.height);
    }

    ctx.strokeStyle = "red";
    ctx.lineWidth = bboxBorderWidth;
    for (let bbox of currentFileNode.current.bboxes) {
      ctx.strokeRect(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
    }

    const currentBbox = currentBboxManipulation.current.bbox;
    ctx.strokeStyle = "blue";
    if (currentBbox !== null) {
      ctx.strokeRect(currentBbox.startX, currentBbox.startY, currentBbox.rectWidth, currentBbox.rectHeight);
    }
  }

  function handleMouseDown(event) {
    const clickedBboxInfo = getClickedBboxInfo(currentFileNode.current.bboxes, event);
    if (clickedBboxInfo === null) {
      startNewBboxDrawing(event);
    } else {
      startClickedBboxResizing(clickedBboxInfo);
    }
  }

  function startNewBboxDrawing(event) {
    currentBboxManipulation.current.type = bboxManipulationType.drawNew;
    currentBboxManipulation.current.bbox = {
      startX: event.nativeEvent.offsetX,
      startY: event.nativeEvent.offsetY,
      rectWidth: 0,
      rectHeight: 0,
    };
  }

  function startClickedBboxResizing(clickedBboxInfo) {
    currentBboxManipulation.current.type = bboxManipulationType.resize;
    currentBboxManipulation.current.bbox = clickedBboxInfo.bbox;
    currentBboxManipulation.current.clickedBboxInfo = clickedBboxInfo;
    redrawCanvas();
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
    let bbox = currentBboxManipulation.current.bbox;

    bbox.rectWidth = event.nativeEvent.offsetX - bbox.startX;
    bbox.rectHeight = event.nativeEvent.offsetY - bbox.startY;

    redrawCanvas();
  }

  function updateResizedCheckbox(event) {
    let bbox = currentBboxManipulation.current.bbox;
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

    redrawCanvas();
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
    const currentBbox = currentBboxManipulation.current.bbox;
    const [width, height] = [Math.abs(currentBbox.rectWidth), Math.abs(currentBbox.rectHeight)];

    if (width > 0 && height > 0) {
      normalizeBbox(currentBbox);
      currentFileNode.current.bboxes.push(currentBbox);
    }

    redrawCanvas();
  }

  function stopClickedBboxResizing() {
    normalizeBbox(currentBboxManipulation.current.bbox);
    console.log(currentBboxManipulation.current.bbox);
  }

  return (
    <div className={styles.imageEdit}>
      <canvas ref={canvasRef} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} />
    </div>
  );
}
