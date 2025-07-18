import { Box, Typography, Select, MenuItem, FormControl, InputLabel, Button, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { userStorageActions } from "../store/slices/userStorageSlice";
import { RootState } from "../store/store";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { createProject, getFileUploadInfo, getUserProjects } from "../network/service/projectService";
import { useApiCall } from "../hooks/useApiCall";
import { ApiError } from "../network/api";
import { networkInfoActions } from "../store/slices/networkInfoSlice";

export default function ProjectSelectionPage() {
    const projects = useSelector((state: RootState) => state.userStorage.projects);
    const selectedProject = useSelector((state: RootState) => state.userStorage.selectedProject);
    const [createNewProject, setCreateNewProject] = useState(false);
    const [newProjectName, setNewProjectName] = useState("");
    const dispatch = useDispatch();
    const { token } = useAuth();
    const callApi = useApiCall();
    const navigate = useNavigate();

    useEffect(() => {
        callApi(getUserProjects, [token], (projects) => {
            dispatch(userStorageActions.setProjects({ projects: projects }));
        });
        callApi(getFileUploadInfo, [token], (uploadInfo) => {
            dispatch(networkInfoActions.setNetworkInfo({ networkInfo: uploadInfo }));
        });
    }, []);

    function handleChange(project: string | null) {
        if (project) {
            dispatch(userStorageActions.setSelectedProject({ project: project }));
        }
    }

    function handleSelectButtonClick() {
        if (selectedProject) {
            navigate("/project");
        }
    }

    function handleCreateNewProjectButtonClick() {
        if (!createNewProject) {
            setCreateNewProject(true);
        }
    }

    function handleBackButtonClick() {
        setCreateNewProject(false);
    }

    function handleUploadCreateProject() {
        callApi(
            createProject,
            [newProjectName, token],
            () => {
                dispatch(userStorageActions.setProjects({ projects: [...projects, newProjectName] }));
                dispatch(userStorageActions.setSelectedProject({ project: newProjectName }));
                navigate("/project");
            },
            (error) => {
                if (error instanceof ApiError && error.status === 409) {
                    alert("Project with this name already exists. Please choose a different name.");
                } else {
                    console.error("Error creating project:", error);
                    alert("An error occurred while creating the project. Please try again.");
                }
            },
        );
    }

    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            height="100%"
            padding={3}
        >
            <Box
                gap={2}
                width={"400px"}
                bgcolor={"rgb(18, 18, 18)"}
                display={"flex"}
                flexDirection={"column"}
                alignItems={"center"}
                padding={2}
                boxShadow={10}
                borderRadius={2}
                border={"rgba(189, 189, 189, 0.4) solid 1px"}
            >
                {createNewProject ? (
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
                        <Button style={{ width: "100%" }} variant="contained" onClick={handleUploadCreateProject}>
                            Create
                        </Button>
                        <Button style={{ width: "100%" }} variant="outlined" onClick={handleBackButtonClick}>
                            Back
                        </Button>
                    </>
                ) : (
                    <>
                        <Typography variant="h4" gutterBottom>
                            Select a project
                        </Typography>

                        <FormControl sx={{ width: "100%" }}>
                            <InputLabel id="project-select-label" component="span">
                                Project
                            </InputLabel>
                            <Select
                                labelId="project-select-label"
                                id="project-select"
                                name="project-select"
                                value={selectedProject || ""}
                                label="Project"
                                onChange={(event) => handleChange(event.target.value)}
                            >
                                {projects.map((project) => (
                                    <MenuItem key={project} value={project}>
                                        {project}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <Button
                            style={{ width: "100%" }}
                            variant="contained"
                            disabled={!selectedProject}
                            onClick={handleSelectButtonClick}
                        >
                            Select
                        </Button>
                        <Button
                            style={{ width: "100%" }}
                            variant="outlined"
                            onClick={handleCreateNewProjectButtonClick}
                        >
                            Create new project
                        </Button>
                    </>
                )}
            </Box>
        </Box>
    );
}
