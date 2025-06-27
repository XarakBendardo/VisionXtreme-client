import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Button } from '@mui/material';
import { Bbox, generateBboxId } from '../../utils/Bbox';
import BboxLabelSelect from './BboxLabelSelect';

interface BboxLabelPopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    bbox: Bbox;
}

export default function BboxLabelPopup({ open, setOpen, bbox }: BboxLabelPopupProps) {
    return (
        <Dialog open={open}>
            <DialogTitle>{"Use Google's location service?"}</DialogTitle>
            <DialogContent>
                <BboxLabelSelect bbox={bbox} bboxId={generateBboxId(bbox)} />
            </DialogContent>
            <DialogActions>
                <Button variant="contained" onClick={() => setOpen(false)}>
                    OK
                </Button>
            </DialogActions>
        </Dialog>
    );
}
