import { useEffect, useState } from "react";
import BboxList from "./BboxList";
import { Bbox } from "../utils/BBox";
import BboxEditOptions from "./BBoxEditOptions";
import { BboxStorageAction } from "../utils/BboxStorage";

type BboxEditProps = {
  currentFileNodeFilePath: string;
  currentFileNodeBboxes: Bbox[];
  dispatchGlobalBboxStorage: React.ActionDispatch<[action: BboxStorageAction]>;
};

export default function BboxEdit({
  currentFileNodeFilePath,
  currentFileNodeBboxes,
  dispatchGlobalBboxStorage,
}: BboxEditProps) {
  const [selectedBboxes, setSelectedBboxes] = useState<Bbox[]>([]);

  useEffect(() => {
    setSelectedBboxes([]);
  }, [currentFileNodeFilePath]);

  return (
    <>
      <BboxList currentFileNodeBboxes={currentFileNodeBboxes} setSelectedBboxes={setSelectedBboxes} />
      <BboxEditOptions
        currentFileNodeFilePath={currentFileNodeFilePath}
        selectedBboxes={selectedBboxes}
        setSelectedBboxes={setSelectedBboxes}
        dispatchGlobalBboxStorage={dispatchGlobalBboxStorage}
      />
    </>
  );
}
