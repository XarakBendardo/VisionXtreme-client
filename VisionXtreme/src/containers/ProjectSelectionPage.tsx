import { useState } from "react";
import { Box, Typography, Select, MenuItem, FormControl, InputLabel, SelectChangeEvent, Button } from "@mui/material";

const projects: string[] = ["Project Alpha", "Project Beta", "Project Gamma", "Project Delta"];

export default function ProjectSelectionPage() {
    const [selectedProject, setSelectedProject] = useState<string>("");

    const handleChange = (event: SelectChangeEvent<string>) => {
        setSelectedProject(event.target.value);
    };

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
                        value={selectedProject}
                        label="Project"
                        onChange={handleChange}
                    >
                        {projects.map((project) => (
                            <MenuItem key={project} value={project}>
                                {project}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Button style={{ width: "100%" }} variant="contained" disabled={!(selectedProject !== "")}>
                    Select
                </Button>
            </Box>
        </Box>
    );
}
