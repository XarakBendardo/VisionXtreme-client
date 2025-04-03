import { useEffect, useRef } from "react";
import styles from "../styles/MainPage.module.css";

const mouseButtons = {
  left: 0,
  middle: 1,
  right: 2,
};

export default function ImageEdit({ currentImg }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const currentBbox = useRef(null);
  const bboxes = useRef([]);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!currentImg) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = currentImg;
    img.onload = () => {
      imageRef.current = img;
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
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
    ctx.lineWidth = 2;
    for (let bbox of bboxes.current) {
      ctx.strokeRect(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
    }
  }

  function startCurrentBboxDrawing(event) {
    if (event.button !== mouseButtons.left) {
      return;
    }

    isDrawing.current = true;
    currentBbox.current = {
      startX: event.nativeEvent.offsetX,
      startY: event.nativeEvent.offsetY,
      rectWidth: 0,
      rectHeight: 0,
    };
  }

  function updateCurrentBbox(event) {
    if (!isDrawing.current) {
      return;
    }

    let bbox = currentBbox.current;

    bbox.rectWidth = event.nativeEvent.offsetX - bbox.startX;
    bbox.rectHeight = event.nativeEvent.offsetY - bbox.startY;

    redrawCanvas();

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.strokeRect(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
  }

  function stopCurrentBboxDrawing() {
    if (!isDrawing.current) {
      return;
    }

    isDrawing.current = false;
    const [width, height] = [Math.abs(currentBbox.current.rectWidth), Math.abs(currentBbox.current.rectWidth)];

    if (width > 0 && height > 0) {
      bboxes.current.push(currentBbox.current);
    }

    redrawCanvas();
  }

  return (
    <div className={styles.imageEdit}>
      <canvas
        ref={canvasRef}
        onMouseDown={startCurrentBboxDrawing}
        onMouseMove={updateCurrentBbox}
        onMouseUp={stopCurrentBboxDrawing}
      />
    </div>
  );
}
