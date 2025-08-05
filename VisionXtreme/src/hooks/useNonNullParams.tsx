import { useNavigate, useParams } from "react-router-dom";

export default function useNonNullParams() {
    const { projectName } = useParams();
    const navigate = useNavigate();

    if (!projectName) {
        navigate("/project-selection");
        throw new Error("Project name parameter is required but was not provided.");
    }

    return { projectName: projectName };
}
