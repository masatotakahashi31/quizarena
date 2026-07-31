import {createTheme, type Theme} from "@mui/material";
import {green, orange} from "@mui/Material/colors";

const theme: Theme = createTheme({
    palette: {
        primary: {
            main: orange[500],
        },
        secondary: {
            main: green[500],
        }
    },
    spacing: 10,
});

export default theme;