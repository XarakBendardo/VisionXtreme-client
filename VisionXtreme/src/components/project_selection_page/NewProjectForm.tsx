import { Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useApiCall } from "../../hooks/useApiCall";
import { createProject } from "../../network/service/projectService";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { userStorageActions } from "../../store/slices/userStorageSlice";
import { ApiError } from "../../network/api";
import DirectoryUploader from "../project_page/DirectoryUploader";
import { RootState } from "../../store/store";
import { showMessage } from "../../store/reducerWrappers";

interface NewProjectFormProps {
    setCreateNewProject: (value: React.SetStateAction<boolean>) => void;
}

export default function NewProjectForm({ setCreateNewProject }: NewProjectFormProps) {
    const [newProjectName, setNewProjectName] = useState("");
    const callApi = useApiCall();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { token } = useAuth();
    const [files, setFiles] = useState<File[]>([]);

    function handleUploadCreateProject() {
        if (newProjectName === "") {
            showMessage("Project name is empty. Please, provide a new project name.");
            return;
        }

        if (files.length === 0) {
            showMessage("No files selected. Please, select a directory of images to upload.");
            return;
        }

        callApi(
            createProject,
            [newProjectName, files, token],
            () => {
                dispatch(userStorageActions.addProject({ project: newProjectName }));
                dispatch(userStorageActions.setSelectedProject({ project: newProjectName }));
                navigate(`/project/${newProjectName}`);
            },
            (error) => {
                if (error instanceof ApiError && error.status === 409) {
                    showMessage("Project with this name already exists. Please choose a different name.");
                } else {
                    console.error("Error creating project:", error);
                    showMessage("An error occurred while creating the project. Please try again.");
                }
            },
        );
    }

    return (
        <>
            <Typography variant="h4" gutterBottom>
                Create new project
            </Typography>

            <TextField
                id="new-project-name-text-field"
                label="Project name"
                value={newProjectName}
                onChange={(event) => setNewProjectName(event.target.value)}
                variant="outlined"
                style={{ width: "100%" }}
            />
            <DirectoryUploader setFiles={setFiles} />
            <Button style={{ width: "100%" }} variant="contained" onClick={handleUploadCreateProject}>
                Create
            </Button>
            <Button style={{ width: "100%" }} variant="outlined" onClick={() => setCreateNewProject(false)}>
                Back
            </Button>
        </>
    );
}
