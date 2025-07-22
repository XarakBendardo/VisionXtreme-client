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
            <div style={{ flex: 1, overflowY: "scroll" }}>
                <BboxList />
            </div>
            <div>
                <BboxEditOptions />
            </div>
            <div>
                <LabelManagement />
            </div>
        </>
    );
}
