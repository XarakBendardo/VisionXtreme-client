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

const bboxManipulation = {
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

export default function ImageEdit({ currentImg, currentFileNode }) {
  const canvasRef = useRef(null);
  const currentBboxManipulation = useRef(null);
  const currentBbox = useRef(null);
  const imageRef = useRef(null);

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
    if (event.button !== mouseButtons.left) {
      return;
    }

    currentBboxManipulation.current = bboxManipulation.drawNew;
    currentBbox.current = {
      startX: event.nativeEvent.offsetX,
      startY: event.nativeEvent.offsetY,
      rectWidth: 0,
      rectHeight: 0,
    };
  }

  function startClickedBboxResizing(clickedBboxInfo) {
    currentBbox.current = clickedBboxInfo.bbox;
    currentBboxManipulation.current = bboxManipulation.resize;
  }

  function handleMouseMove(event) {
    switch (currentBboxManipulation.current) {
      case bboxManipulation.drawNew:
        updateNewBbox(event);
        break;
      case bboxManipulation.resize:
        updateResizedCheckbox(event);
        break;
      default:
        break;
    }
  }

  function updateNewBbox(event) {
    let bbox = currentBbox.current;

    bbox.rectWidth = event.nativeEvent.offsetX - bbox.startX;
    bbox.rectHeight = event.nativeEvent.offsetY - bbox.startY;

    redrawCanvas();

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = "red";
    ctx.lineWidth = bboxBorderWidth;
    ctx.strokeRect(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
  }

  function updateResizedCheckbox(event) {
    let bbox = currentBbox.current;
    bbox.rectWidth = event.nativeEvent.offsetX - bbox.startX;
    bbox.rectHeight = event.nativeEvent.offsetY - bbox.startY;
    redrawCanvas();
  }

  function handleMouseUp() {
    stopCurrentBboxDrawing();
    currentBboxManipulation.current = null;
  }

  function stopCurrentBboxDrawing() {
    function addBbox(bbox) {
      if (bbox.rectWidth < 0) {
        bbox.startX += bbox.rectWidth;
        bbox.rectWidth = -bbox.rectWidth;
      }
      if (bbox.rectHeight < 0) {
        bbox.startY += bbox.rectHeight;
        bbox.rectHeight = -bbox.rectHeight;
      }
      currentFileNode.current.bboxes.push(bbox);
    }

    if (currentBboxManipulation.current !== bboxManipulation.drawNew) {
      return;
    }

    // currentBboxManipulation.current = null;
    const [width, height] = [Math.abs(currentBbox.current.rectWidth), Math.abs(currentBbox.current.rectHeight)];

    if (width > 0 && height > 0) {
      addBbox(currentBbox.current);
    }

    redrawCanvas();
  }

  return (
    <div className={styles.imageEdit}>
      <canvas ref={canvasRef} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} />
    </div>
  );
}
