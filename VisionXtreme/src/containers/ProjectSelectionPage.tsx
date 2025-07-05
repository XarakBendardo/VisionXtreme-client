import { Box, Typography, Select, MenuItem, FormControl, InputLabel, SelectChangeEvent, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { userStorageActions } from "../store/user_storage/userStorageSlice";
import { RootState } from "../store/store";
import { useEffect } from "react";
import { fetchApi } from "../network/api";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { getUserProjects } from "../network/service/projectService";
import { useApiCall } from "../hooks/useApiCall";

export default function ProjectSelectionPage() {
    const projects = useSelector((state: RootState) => state.userStorage.projects);
    const selectedProject = useSelector((state: RootState) => state.userStorage.selectedProject);
    const dispatch = useDispatch();
    const { token } = useAuth();
    const callApi = useApiCall();
    const navigate = useNavigate();

    useEffect(() => {
        callApi(getUserProjects, [token], (projects) => {
            dispatch(userStorageActions.setProjects({ projects: projects }));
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
                <Typography variant="h4" gutterBottom>
                    Select a Project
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
            </Box>
        </Box>
    );
}
