import BboxList from "./BboxList";
import { Bbox } from "../../utils/Bbox";
import BboxEditOptions from "./BboxEditOptions";
import LabelManagement from "./LabelManagement";

export type SelectedBboxesAction =
    | { type: "select"; bbox: Bbox }
    | { type: "unselect"; bbox: Bbox }
    | { type: "select_all" }
    | { type: "unselect_all" };

export default function BboxEdit() {
    return (
        <>
            <div style={{ height: "50%" }}>
                <BboxList />
            </div>
            <div style={{ height: "25%" }}>
                <BboxEditOptions />
            </div>
            <div style={{ height: "25%" }}>
                <LabelManagement />
            </div>
        </>
    );
}
