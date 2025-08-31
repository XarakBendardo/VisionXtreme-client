import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserStorageSlice {
    projects: string[];
    selectedProject: string | null;
}

const initialState: UserStorageSlice = {
    projects: [],
    selectedProject: null,
};

const userStorageSlice = createSlice({
    name: "userStorage",
    initialState,
    reducers: {
        setProjects: (state, action: PayloadAction<{ projects: string[] }>) => {
            state.projects = action.payload.projects;
        },

        setSelectedProject: (state, action: PayloadAction<{ project: string | null }>) => {
            state.selectedProject = action.payload.project;
        },

        addProject(state, action: PayloadAction<{ project: string }>) {
            state.projects = [...state.projects, action.payload.project];
        },
    },
});

export const userStorageActions = userStorageSlice.actions;
export default userStorageSlice.reducer;
