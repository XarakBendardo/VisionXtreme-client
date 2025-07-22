import { Button } from "@mui/material";
import DriveFolderUploadIcon from "@mui/icons-material/DriveFolderUpload";

export default function DirectoryUploader({
    handleDirectoryChange,
}: {
    handleDirectoryChange: React.ChangeEventHandler<HTMLInputElement> | undefined;
}) {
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
        </>
    );
}
