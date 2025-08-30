import React from "react";
import Menu from "@mui/material/Menu";
import Fade from "@mui/material/Fade";
import { Button, MenuItemProps } from "@mui/material";

interface MenuDropdownProps {
    title: string;
    children?: React.ReactNode;
}

export default function MenuDropdown({ title, children }: MenuDropdownProps) {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const enhancedChildren = React.Children.map(children, (child) => {
        if (React.isValidElement<MenuItemProps>(child)) {
            return React.cloneElement(child, {
                onClick: (event: React.MouseEvent<HTMLElement>) => {
                    child.props.onClick?.(event as React.MouseEvent<HTMLLIElement>);
                    handleClose();
                },
            });
        }
        return child;
    });

    return (
        <div>
            <Button
                id="fade-button"
                aria-controls={open ? "fade-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                onClick={handleClick}
                style={{ color: "white" }}
            >
                {title}
            </Button>
            <Menu
                id="fade-menu"
                slotProps={{
                    list: { "aria-labelledby": "fade-button" },
                }}
                slots={{ transition: Fade }}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
            >
                {enhancedChildren}
            </Menu>
        </div>
    );
}
