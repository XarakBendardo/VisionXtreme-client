import { Typography } from "@mui/material";
import { ReactNode } from "react";

interface MediumHeaderProps {
    children: ReactNode;
}

export function MediumHeader({ children }: MediumHeaderProps) {
    return <Typography style={{ textAlign: "center", fontSize: "24px" }}>{children}</Typography>;
}

export function LargeHeader({ children }: MediumHeaderProps) {
    return <Typography style={{ textAlign: "center", fontSize: "28px" }}>{children}</Typography>;
}
