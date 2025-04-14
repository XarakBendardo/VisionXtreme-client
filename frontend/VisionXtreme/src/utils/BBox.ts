export class Bbox {
  startX: number;
  startY: number;
  rectWidth: number;
  rectHeight: number;

  constructor(startX: number, startY: number, rectWidth: number = 0, rectHeight: number = 0) {
    this.startX = startX;
    this.startY = startY;
    this.rectWidth = rectWidth;
    this.rectHeight = rectHeight;
  }

  static fromOther(bbox: Bbox): Bbox {
    return new Bbox(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
  }
}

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

export enum bboxMousePosition {
  outside = "outside",
  inside = "inside",
  leftBound = "left",
  rightBound = "right",
  topBound = "top",
  bottomBound = "bottom",
}

export class ClickedBboxMousePositionInfo {
  bbox: Bbox | null;
  xWise: string;
  yWise: string;

  constructor(
    bbox: Bbox | null = null,
    xWise: string = bboxMousePosition.outside,
    yWise: string = bboxMousePosition.outside
  ) {
    this.bbox = bbox;
    this.xWise = xWise;
    this.yWise = yWise;
  }
}

export function getClickedBboxInfo(
  bboxes: Bbox[],
  mouseX: number,
  mouseY: number,
  tolerance: number
): ClickedBboxMousePositionInfo {
  for (const bbox of bboxes) {
    if (
      mouseX < bbox.startX ||
      mouseX > bbox.startX + bbox.rectWidth ||
      mouseY < bbox.startY ||
      mouseY > bbox.startY + bbox.rectHeight
    ) {
      continue;
    }

    let bboxMousePositionInfo = new ClickedBboxMousePositionInfo(
      bbox,
      bboxMousePosition.inside,
      bboxMousePosition.inside
    );

    const distLeft = Math.abs(mouseX - bbox.startX);
    const distRight = Math.abs(mouseX - bbox.startX - bbox.rectWidth);
    const distTop = Math.abs(mouseY - bbox.startY);
    const distBottom = Math.abs(mouseY - bbox.startY - bbox.rectHeight);

    if (distLeft <= tolerance) {
      bboxMousePositionInfo.xWise = bboxMousePosition.leftBound;
    } else if (distRight <= tolerance) {
      bboxMousePositionInfo.xWise = bboxMousePosition.rightBound;
    }

    if (distTop <= tolerance) {
      bboxMousePositionInfo.yWise = bboxMousePosition.topBound;
    } else if (distBottom <= tolerance) {
      bboxMousePositionInfo.yWise = bboxMousePosition.bottomBound;
    }

    if (
      bboxMousePositionInfo.xWise !== bboxMousePosition.inside ||
      bboxMousePositionInfo.yWise !== bboxMousePosition.inside
    ) {
      return bboxMousePositionInfo;
    }
  }
  return new ClickedBboxMousePositionInfo();
}

export enum bboxManipulationType {
  none = "none",
  drawNew = "create",
  resize = "resize",
}
