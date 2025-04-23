import { Bbox } from "./Bbox";

export type BboxStorage = Map<string, Bbox[]>;

export type BboxStorageAction =
  | { type: "add_file"; data: { filePath: string } }
  | { type: "add_bbox"; data: { filePath: string; bbox: Bbox } }
  | { type: "replace_bbox"; data: { filePath: string; oldBbox: Bbox; newBbox: Bbox } }
  | { type: "remove_bbox"; data: { filePath: string; bbox: Bbox } }
  | { type: "remove_bboxes"; data: { filePath: string; bboxes: Bbox[] } }
  | { type: "remove_all"; data: { filePath: string } };

export function bboxGlobalStorageReducer(prev: BboxStorage, action: BboxStorageAction): BboxStorage {
  const updatedMap: BboxStorage = new Map(prev);
  const filePath = action.data.filePath;
  const existingBboxes = prev.get(filePath) || [];
  switch (action.type) {
    case "add_file":
      if (!updatedMap.has(filePath)) {
        updatedMap.set(filePath, []);
      }
      break;

    case "add_bbox":
      const bboxToAdd = action.data.bbox;
      if (updatedMap.has(filePath)) {
        updatedMap.set(filePath, [...existingBboxes, bboxToAdd]);
      }
      break;

    case "replace_bbox":
      const oldBbox = action.data.oldBbox;
      const newBbox = action.data.newBbox;
      if (existingBboxes) {
        updatedMap.set(
          filePath,
          existingBboxes.map((b) => (b === oldBbox ? newBbox : b))
        );
      }
      break;

    case "remove_bbox":
      const bboxToRemove = action.data.bbox;
      if (existingBboxes) {
        updatedMap.set(
          filePath,
          [...existingBboxes].filter((b) => b !== bboxToRemove)
        );
      }
      break;

    case "remove_bboxes":
      const bboxesToRemove = action.data.bboxes;
      if (existingBboxes) {
        updatedMap.set(
          filePath,
          [...existingBboxes].filter((b) => !bboxesToRemove.includes(b))
        );
      }
      break;

    case "remove_all":
      updatedMap.set(filePath, []);
      break;
  }
  return updatedMap;
}
