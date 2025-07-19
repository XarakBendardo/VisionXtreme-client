import { Button } from "@mui/material";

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
                <Button variant="contained" component="span">
                    Upload Folder
                </Button>
            </label>
        </>
    );
}
