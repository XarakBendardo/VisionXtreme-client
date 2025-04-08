import styles from "../styles/MainPage.module.css";

export default function BBoxList({ currentFileNode }) {
  console.log(currentFileNode.current);

  return (
    <div className={styles.BBoxList}>
      <h3>Bouding boxes:</h3>
      <ul>
        {currentFileNode.current &&
          currentFileNode.current.bboxes.map((bbox, index) => {
            return <BBoxListElement key={index} bbox={bbox} />;
          })}
      </ul>
    </div>
  );
}

function BBoxListElement({ bbox }) {
  return (
    <li>
      <span>
        X: {bbox.startX} <br />
        Y: {bbox.startY} <br />
        Width: {bbox.rectWidth} <br />
        Height: {bbox.rectHeight}
      </span>
    </li>
  );
}
