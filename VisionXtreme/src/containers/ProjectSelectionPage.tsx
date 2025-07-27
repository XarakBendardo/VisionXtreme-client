import { Box, useTheme } from "@mui/material";
import { useDispatch } from "react-redux";
import { userStorageActions } from "../store/slices/userStorageSlice";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getUserProjects } from "../network/service/projectService";
import { useApiCall } from "../hooks/useApiCall";
import NewProjectForm from "../components/project_selection_page/NewProjectForm";
import SelectProjectForm from "../components/project_selection_page/SelectProjectForm";

export default function ProjectSelectionPage() {
    const [createNewProject, setCreateNewProject] = useState(false);
    const dispatch = useDispatch();
    const { token } = useAuth();
    const callApi = useApiCall();
    const theme = useTheme();

    useEffect(() => {
        callApi(getUserProjects, [token], (projects) => {
            dispatch(userStorageActions.setProjects({ projects: projects }));
        });
    }, []);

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
                bgcolor={theme.palette.background.paper}
                display={"flex"}
                flexDirection={"column"}
                alignItems={"center"}
                padding={2}
                boxShadow={10}
                borderRadius={2}
                border={"rgba(189, 189, 189, 0.4) solid 1px"}
            >
                {createNewProject ? (
                    <NewProjectForm setCreateNewProject={setCreateNewProject} />
                ) : (
                    <SelectProjectForm setCreateNewProject={setCreateNewProject} />
                )}
            </Box>
        </Box>
    );
}
