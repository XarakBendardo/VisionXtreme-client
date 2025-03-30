import { useState } from "react";
import styles from "./MainPage.module.css";

export default function Sidebar() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    const fileList = selectedFiles.map((file) => ({
      name: file.name,
      path: file.webkitRelativePath,
      size: file.size,
    }));
    setFiles(fileList);
  };

  return (
    <div className={styles.sidebar}>
      <input
        type="file"
        webkitdirectory="true"
        directory="true"
        multiple
        onChange={handleFileChange}
        className={styles.fileInput}
      />
      <h3>Uploaded Files:</h3>
      <ul>
        {files.map((file, index) => (
          <li key={index}>
            {file.path} ({(file.size / 1024).toFixed(2)} KB)
          </li>
        ))}
      </ul>
    </div>
  );
}
