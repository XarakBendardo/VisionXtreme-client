import { Typography } from "@mui/material";
import { ReactNode } from "react";

interface HeaderProps {
    children?: ReactNode;
}

export function SmallHeader({ children }: HeaderProps) {
    return <Typography style={{ textAlign: "center", fontSize: "20px" }}>{children}</Typography>;
}

export function MediumHeader({ children }: HeaderProps) {
    return <Typography style={{ textAlign: "center", fontSize: "24px" }}>{children}</Typography>;
}

export function LargeHeader({ children }: HeaderProps) {
    return <Typography style={{ textAlign: "center", fontSize: "28px" }}>{children}</Typography>;
}
