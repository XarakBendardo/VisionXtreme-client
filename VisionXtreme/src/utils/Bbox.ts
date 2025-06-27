/**
 * Represents a bounding box with position and size.
 */
export interface Bbox {
    startX: number;
    startY: number;
    rectWidth: number;
    rectHeight: number;
    labelIndex: number;
    isSelected: boolean;
}

export function bboxEquals(bbox1: Bbox, bbox2: Bbox): boolean {
    return (
        bbox1.startX === bbox2.startX &&
        bbox1.startY === bbox2.startY &&
        bbox1.rectWidth === bbox2.rectWidth &&
        bbox1.rectHeight === bbox2.rectHeight
    );
}

export function generateBboxId(bbox: Bbox): string {
    return `${bbox.startX}-${bbox.startY}-${bbox.rectWidth}-${bbox.rectHeight}`;
}

export enum BboxBorderWidth {
    default = 2,
    bolded = 4,
}

/**
 * Ensures that startX and startY are coordinates od the top-left corner of the Bbox, and rectWidth and rectHeight are positive values.
 * Doesn't modify the original Bbox.
 * @param bbox - The Bbox to normalize.
 * @returns A new normalized Bbox.
 */
export function normalizeBbox(bbox: Bbox): Bbox {
    let newBbox = { ...bbox };
    if (newBbox.rectWidth < 0) {
        newBbox.startX += newBbox.rectWidth;
        newBbox.rectWidth = -newBbox.rectWidth;
    }
    if (newBbox.rectHeight < 0) {
        newBbox.startY += newBbox.rectHeight;
        newBbox.rectHeight = -newBbox.rectHeight;
    }
    if (newBbox.startX < 0) {
        newBbox.startX = 0;
    }
    if (newBbox.startY < 0) {
        newBbox.startY = 0;
    }
    return newBbox;
}

/**
 * Represents possible positions of the mouse relative to a bounding box.
 */
export enum bboxMousePosition {
    outside = 'outside',
    inside = 'inside',
    leftBound = 'left',
    rightBound = 'right',
    topBound = 'top',
    bottomBound = 'bottom',
}

/**
 * Contains information about the Bbox that was clicked and the mouse's position relative to it.
 */
export class ClickedBboxInfo {
    bbox: Bbox | null;
    mousePosXWise: string;
    mousePosYWise: string;
    isNew: boolean;

    constructor(
        bbox: Bbox | null = null,
        mousePosXWise: string = bboxMousePosition.outside,
        mousePosYWise: string = bboxMousePosition.outside,
        isNew: boolean = true,
    ) {
        this.bbox = bbox;
        this.mousePosXWise = mousePosXWise;
        this.mousePosYWise = mousePosYWise;
        this.isNew = isNew;
    }
}

/**
 * Finds the Bbox under the mouse cursor and returns info about its relative position.
 * @param bboxes - The list of Bboxes to search.
 * @param mouseX - The X coordinate of the mouse.
 * @param mouseY - The Y coordinate of the mouse.
 * @param tolerance - The pixel tolerance to detect if mouse is near an edge.
 * @returns Information about the clicked Bbox and relative mouse position.
 */
export function getClickedBboxInfo(bboxes: Bbox[], mouseX: number, mouseY: number): ClickedBboxInfo {
    for (const bbox of bboxes) {
        const tolerance = (bbox.isSelected ? BboxBorderWidth.bolded : BboxBorderWidth.default) + 2;
        if (
            mouseX < bbox.startX - tolerance ||
            mouseX > bbox.startX + bbox.rectWidth + tolerance ||
            mouseY < bbox.startY - tolerance ||
            mouseY > bbox.startY + bbox.rectHeight + tolerance
        ) {
            continue;
        }

        let bboxMousePositionInfo = new ClickedBboxInfo(
            bbox,
            bboxMousePosition.inside,
            bboxMousePosition.inside,
            false,
        );

        const distLeft = Math.abs(mouseX - bbox.startX);
        const distRight = Math.abs(mouseX - bbox.startX - bbox.rectWidth);
        const distTop = Math.abs(mouseY - bbox.startY);
        const distBottom = Math.abs(mouseY - bbox.startY - bbox.rectHeight);

        if (distLeft <= tolerance) {
            bboxMousePositionInfo.mousePosXWise = bboxMousePosition.leftBound;
        } else if (distRight <= tolerance) {
            bboxMousePositionInfo.mousePosXWise = bboxMousePosition.rightBound;
        }

        if (distTop <= tolerance) {
            bboxMousePositionInfo.mousePosYWise = bboxMousePosition.topBound;
        } else if (distBottom <= tolerance) {
            bboxMousePositionInfo.mousePosYWise = bboxMousePosition.bottomBound;
        }

        if (
            bboxMousePositionInfo.mousePosXWise !== bboxMousePosition.inside ||
            bboxMousePositionInfo.mousePosYWise !== bboxMousePosition.inside
        ) {
            return bboxMousePositionInfo;
        }
    }
    return new ClickedBboxInfo();
}

/**
 * Types of manipulation that can be performed on a Bbox.
 */
export enum bboxManipulationType {
    none = 'none',
    drawNew = 'create',
    resize = 'resize',
}
