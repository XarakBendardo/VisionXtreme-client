import { Button, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { useNavigate } from "react-router-dom";
import { userStorageActions } from "../../store/slices/userStorageSlice";

interface SelectProjectFormProps {
    setCreateNewProject: (value: React.SetStateAction<boolean>) => void;
}

export default function SelectProjectForm({ setCreateNewProject }: SelectProjectFormProps) {
    const projects = useSelector((state: RootState) => state.userStorage.projects);
    const selectedProject = useSelector((state: RootState) => state.userStorage.selectedProject);
    const dispatch = useDispatch();

    const navigate = useNavigate();

    function handleSelectButtonClick() {
        if (selectedProject) {
            navigate(`/project/${selectedProject}`);
        }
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
            <Button
                style={{ width: "100%" }}
                variant="contained"
                disabled={!selectedProject}
                onClick={handleSelectButtonClick}
            >
                Select
            </Button>
            <Button style={{ width: "100%" }} variant="outlined" onClick={() => setCreateNewProject(true)}>
                Create new project
            </Button>
        </>
    );
}
