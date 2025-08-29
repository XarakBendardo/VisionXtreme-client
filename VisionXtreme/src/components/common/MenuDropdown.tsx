import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fade from "@mui/material/Fade";
import { Button } from "@mui/material";

export interface MenuOptionElementProps {
    optionText: string;
    optionOnClick: React.MouseEventHandler<HTMLLIElement>;
}

interface MenuDropdownProps {
    title: string;
    options: MenuOptionElementProps[];
}

export default function MenuDropdown({ title, options }: MenuDropdownProps) {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    function handleClick(event: React.MouseEvent<HTMLElement>) {
        setAnchorEl(event.currentTarget);
    }

    function handleClose() {
        setAnchorEl(null);
    }

    return (
        <div>
            <Button
                id="fade-button"
                aria-controls={open ? "fade-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                onClick={handleClick}
                style={{
                    color: "white",
                }}
            >
                {title}
            </Button>
            <Menu
                id="fade-menu"
                slotProps={{
                    list: {
                        "aria-labelledby": "fade-button",
                    },
                }}
                slots={{ transition: Fade }}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
            >
                {options.map((option, index) => (
                    <MenuItem
                        key={index}
                        onClick={(event) => {
                            option.optionOnClick(event);
                            handleClose();
                        }}
                    >
                        {option.optionText}
                    </MenuItem>
                ))}
            </Menu>
        </div>
    );
}
