import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import {
  addBboxToCurrentFileNode,
  removeBboxFromCurrentFileNode,
  replaceBboxInCurrentFileNode,
} from "../store/current_filenode/currentFileNodeSlice";
import { Bbox, ClickedBboxInfo, bboxMousePosition, getClickedBboxInfo, normalizeBbox } from "../utils/Bbox";
import { setFileNodeBboxes } from "../store/bbox_storage/bboxStorageSlice";

const bboxBorderWidth = 2;

export default function ImgCanvas() {
  const [currentImg, setCurrentImg] = useState<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const currentBboxInfo = useRef<ClickedBboxInfo>(new ClickedBboxInfo());

  const dispatch = useDispatch();
  const currentFileNode = useSelector((state: RootState) => state.currentFileNode);
  const currentFileNodeBboxes = useSelector((state: RootState) => state.currentFileNode.bboxes);

  useEffect(loadCurrentFileNodeData, [currentFileNode.fileURL]);
  useEffect(redrawCanvas, [currentImg, currentFileNodeBboxes]);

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
    const bbox = {
      startX: mouseX,
      startY: mouseY,
      rectWidth: 0,
      rectHeight: 0,
    };
    currentBboxInfo.current = new ClickedBboxInfo(bbox, bboxMousePosition.rightBound, bboxMousePosition.bottomBound);
  }

  function startClickedBboxResizing(clickedBboxInfo: ClickedBboxInfo): void {
    currentBboxInfo.current = clickedBboxInfo;
  }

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

  function handleMouseUp() {
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
  }

  function checkCurrentBboxAfterModifications(modifiedBbox: Bbox) {
    if (modifiedBbox.rectWidth === 0 || modifiedBbox.rectHeight === 0) {
      dispatch(removeBboxFromCurrentFileNode({ bbox: modifiedBbox }));
    } else {
      const normalizedBbox = normalizeBbox(modifiedBbox);
      dispatch(replaceBboxInCurrentFileNode({ oldBbox: modifiedBbox, newBbox: normalizedBbox }));
    }
    dispatch(setFileNodeBboxes({ filePath: currentFileNode.filePath, bboxes: currentFileNode.bboxes }));
  }

  function handleMouseLeave() {
    if (currentBboxInfo.current.bbox) {
      checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
      currentBboxInfo.current.bbox = null;
    }
    currentBboxInfo.current.isNew = false;
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    />
  );
}
