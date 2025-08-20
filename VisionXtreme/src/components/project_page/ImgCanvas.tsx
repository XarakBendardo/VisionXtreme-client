import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import {
    Bbox,
    BboxBorderWidth,
    ClickedBboxInfo,
    bboxMousePosition,
    getClickedBboxInfo,
    normalizeBbox,
} from "../../utils/Bbox";
import BboxLabelPopup from "./BboxLabelPopup";
import { showMessage } from "../../store/reducerWrappers";

export default function ImgCanvas() {
    const [currentImg, setCurrentImg] = useState<HTMLImageElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null!);
    const currentBboxInfo = useRef<ClickedBboxInfo>(new ClickedBboxInfo());

    const isNewBboxDrawing = useRef(false);
    const [openPopup, setOpenPopup] = useState(false);
    const [newBbox, setNewBbox] = useState<Bbox | undefined>();

    const dispatch = useDispatch();
    const currentFileNode = useSelector((state: RootState) => state.projectStorage.currentFileNode);
    const currentFileNodeBboxes = useSelector((state: RootState) => state.projectStorage.currentFileNode.bboxes);
    const labelColors = useSelector((state: RootState) => state.projectStorage.bboxMetadata.labelColors);
    const labels = useSelector((state: RootState) => state.projectStorage.bboxMetadata.labels);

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

    function getLabelColor(label: string): string {
        const labelIndex = labels.indexOf(label);
        return labelColors[labelIndex];
    }

    function redrawCanvas(): void {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (currentImg) {
                ctx.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
            }

            for (let bbox of currentFileNodeBboxes) {
                ctx.strokeStyle = getLabelColor(bbox.label);
                ctx.lineWidth = bbox.isSelected ? BboxBorderWidth.bolded : BboxBorderWidth.default;
                ctx.strokeRect(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
            }
        }
    }

    function handleMouseDown(event: React.MouseEvent<HTMLCanvasElement>): void {
        const [mouseX, mouseY] = [event.nativeEvent.offsetX, event.nativeEvent.offsetY];
        const clickedBboxInfo = getClickedBboxInfo(currentFileNodeBboxes, mouseX, mouseY);
        if (clickedBboxInfo.bbox === null) {
            dispatch(projectStorageActions.unselectAllBboxes());
            if (labels.length === 0) {
                showMessage("You have not added any labels yet. Add a label to create a new bounding box.");
            } else {
                startNewBboxDrawing(event);
            }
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
            label: labels[0],
            isSelected: true,
        };
        currentBboxInfo.current = new ClickedBboxInfo(
            bbox,
            bboxMousePosition.rightBound,
            bboxMousePosition.bottomBound,
        );
        isNewBboxDrawing.current = true;
    }

    function startClickedBboxResizing(clickedBboxInfo: ClickedBboxInfo): void {
        // @TODO change that garbage
        clickedBboxInfo = {
            ...clickedBboxInfo,
            bbox: {
                ...clickedBboxInfo.bbox!,
                isSelected: true,
            },
        };
        currentBboxInfo.current = clickedBboxInfo;
        dispatch(projectStorageActions.selectBbox({ bbox: currentBboxInfo.current.bbox! }));
    }

    function handleMouseMove(event: React.MouseEvent<HTMLCanvasElement>): void {
        const currentBbox = currentBboxInfo.current.bbox;
        if (currentBbox) {
            if (currentBboxInfo.current.isNew) {
                dispatch(projectStorageActions.addBboxToCurrentFileNode({ bbox: currentBbox }));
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
        dispatch(projectStorageActions.replaceBboxInCurrentFileNode({ oldBbox: currentBbox, newBbox: newBbox }));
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
            dispatch(projectStorageActions.removeBboxFromCurrentFileNode({ bbox: modifiedBbox }));
        } else {
            const normalizedBbox = normalizeBbox(modifiedBbox);
            dispatch(
                projectStorageActions.replaceBboxInCurrentFileNode({ oldBbox: modifiedBbox, newBbox: normalizedBbox }),
            );
            if (isNewBboxDrawing.current) {
                setNewBbox(normalizedBbox);
                setOpenPopup(true);
                isNewBboxDrawing.current = false;
            }
        }
    }

    function handleMouseLeave() {
        if (currentBboxInfo.current.bbox) {
            checkCurrentBboxAfterModifications(currentBboxInfo.current.bbox);
            currentBboxInfo.current.bbox = null;
        }
        currentBboxInfo.current.isNew = false;
    }

    return (
        <>
            <canvas
                ref={canvasRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
            />
            {newBbox && <BboxLabelPopup open={openPopup} setOpen={setOpenPopup} bbox={newBbox} />}
        </>
    );
}
