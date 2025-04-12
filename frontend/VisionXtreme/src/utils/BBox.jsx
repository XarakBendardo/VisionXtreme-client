export class Bbox {
  constructor(startX, startY, rectWidth = 0, rectHeight = 0) {
    this.startX = startX;
    this.startY = startY;
    this.rectWidth = rectWidth;
    this.rectHeight = rectHeight;
  }

  static fromOther(bbox) {
    return new Bbox(bbox.startX, bbox.startY, bbox.rectWidth, bbox.rectHeight);
  }
}

export function normalizeBbox(bbox) {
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

export const bboxMousePosition = {
  outside: "outside",
  inside: "inside",
  leftBound: "left",
  rightBound: "right",
  topBound: "top",
  bottomBound: "bottom",
};

export class ClickedMousePositionBboxInfo {
  constructor(bbox, xWise, yWise) {
    this.bbox = bbox;
    this.xWise = xWise;
    this.yWise = yWise;
  }
}

export function getClickedBboxInfo(bboxes, event, tolerance) {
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

    let bboxMousePositionInfo = new ClickedMousePositionBboxInfo(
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
  return null;
}

export class BboxManipulation {
  constructor(type = null, clickedBboxInfo = null) {
    this.type = type;
    this.clickedBboxInfo = clickedBboxInfo;
  }

  getBbox() {
    return this.clickedBboxInfo ? this.clickedBboxInfo.bbox : null;
  }

  setBbox(bbox) {
    if (this.clickedBboxInfo) {
      this.clickedBboxInfo.bbox = bbox;
    }
  }
}

export const bboxManipulationType = {
  drawNew: "create",
  resize: "resize",
};
