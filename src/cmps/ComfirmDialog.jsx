import { Dialog, DialogTitle, DialogContent, DialogActions, Button, } from '@mui/material'

export function ConfirmDialog({ open, title, text, onCancel, onConfirm }) {
    return (
        <Dialog open={open} onClose={onCancel}>
            <DialogTitle>{title}</DialogTitle>

            {text && <DialogContent dividers>{text}</DialogContent>}

            <DialogActions>
                <Button onClick={onCancel}>No</Button>
                <Button onClick={onConfirm} color="error" variant="contained">
                    Yes
                </Button>
            </DialogActions>
        </Dialog>
    )
}
