import { Button } from '@mui/material';

export default function MaterialBasic() {
    return (
        <>
            <Button variant="text" color="secondary" disabled >Text</Button>

            <Button variant="contained" color="secondary" disableElevation sx={{ textTransform: 'none' }}>Contained</Button>

            <Button variant="outlined" color="secondary">Outlined</Button>
        </>
    );
}