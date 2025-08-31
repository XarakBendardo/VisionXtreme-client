import { Button, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useNavigate } from "react-router-dom";
import { userStorageActions } from "../../store/slices/userStorageSlice";
import AddIcon from "@mui/icons-material/Add";
import { useApiCall } from "../../hooks/useApiCall";
import { deleteProject, getUserProjects } from "../../network/service/projectService";
import { useAuth } from "../../hooks/useAuth";
import { showMessage } from "../../store/reducerWrappers";

interface SelectProjectFormProps {
    setCreateNewProject: (value: React.SetStateAction<boolean>) => void;
}

export default function SelectProjectForm({ setCreateNewProject }: SelectProjectFormProps) {
    const projects = useSelector((state: RootState) => state.userStorage.projects);
    const selectedProject = useSelector((state: RootState) => state.userStorage.selectedProject);
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { token } = useAuth();

    const navigate = useNavigate();

    function handleSelectButtonClick() {
        if (selectedProject) {
            navigate(`/project/${selectedProject}`);
        }
    }

    function handleDeleteButtonClick() {
        if (!selectedProject) {
            showMessage("Select project to delete.");
            return;
        }

        showMessage(`Are you sure you wish to delete project '${selectedProject}' permanently?`, () => {
            callApi(deleteProject, [selectedProject, token], () => {
                callApi(getUserProjects, [token], (projects) => {
                    dispatch(userStorageActions.setProjects({ projects }));
                    dispatch(userStorageActions.setSelectedProject({ project: null }));
                    showMessage("Project has been successfully deleted.");
                });
            });
        });
    }

    function handleChange(project: string | null) {
        if (project) {
            dispatch(userStorageActions.setSelectedProject({ project: project }));
        }
    }

    return (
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
            <div style={{ display: "flex", flexDirection: "column", gap: "30px", width: "100%" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <Button variant="contained" disabled={!selectedProject} onClick={handleSelectButtonClick}>
                        Select
                    </Button>
                    <Button
                        variant="outlined"
                        color="error"
                        disabled={!selectedProject}
                        onClick={handleDeleteButtonClick}
                    >
                        Delete
                    </Button>
                </div>
                <Button variant="outlined" onClick={() => setCreateNewProject(true)}>
                    <AddIcon />
                    Create new project
                </Button>
            </div>
        </>
    );
}
