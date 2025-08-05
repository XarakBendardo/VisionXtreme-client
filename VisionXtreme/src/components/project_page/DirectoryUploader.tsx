import { Button, Typography } from "@mui/material";
import DriveFolderUploadIcon from "@mui/icons-material/DriveFolderUpload";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { showMessage } from "../../store/reducerWrappers";

interface DirectoryUploaderProps {
    setFiles: (file: File[]) => void;
}

export default function DirectoryUploader({ setFiles }: DirectoryUploaderProps) {
    const [selectedDirectory, setSelectedDirectory] = useState<string | null>(null);
    const { maxFileSize } = useSelector((state: RootState) => state.networkInfo);

    function handleDirectoryChange(event: React.ChangeEvent<HTMLInputElement>) {
        const selectedImages = Array.from(event.target.files || []).filter((file) =>
            ["image/png", "image/jpeg"].includes(file.type),
        );
        const filteredImages: File[] = [];
        const ommitedImages: string[] = [];
        selectedImages.forEach((img) => {
            if (img.size > maxFileSize) {
                ommitedImages.push(img.webkitRelativePath);
            } else {
                filteredImages.push(img);
            }
        });
        if (ommitedImages.length > 0) {
            showMessage(
                `Following files were ommited due to exceeding maximum file size of ${maxFileSize} bytes:\n${ommitedImages.join(",\n")}`,
            );
        }
        const directoryName = filteredImages[0].webkitRelativePath.split("/")[0];
        setSelectedDirectory(directoryName);
        setFiles(filteredImages);
    }

    return (
        <>
            <input
                id="folder-upload"
                type="file"
                multiple
                onChange={handleDirectoryChange}
                {...{ webkitdirectory: "", directory: "" }}
                style={{ display: "none" }}
            />
            <label htmlFor="folder-upload">
                <Button style={{ width: "100%" }} variant="contained" component="span">
                    <DriveFolderUploadIcon />
                    Upload Folder
                </Button>
            </label>
            {selectedDirectory && <Typography>Selected directory: {selectedDirectory}</Typography>}
        </>
    );
}
