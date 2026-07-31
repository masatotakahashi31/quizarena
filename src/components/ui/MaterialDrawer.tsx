import {Home,Mail,Info,AccountTree} from "@mui/icons-material";
import {Box,Button,Drawer,List,ListItem,ListItemButton,ListItemText,ListItemIcon,Menu,ThemeProvider} from "@mui/material";
import {useState} from "react";
import theme from "./Theme"
import { Grid } from "@mui/material";

const menu = [
    {title:'ホーム', href: "home.html", icon: Home}, 
    {title:'問い合わせ', href: "contact.html", icon: Mail},
    {title:'会社概要', href: "conpany.html", icon: Info},
    {title:'サイトマップ', href: "sitemap.html", icon: AccountTree}
];

export default function MaterialDrawer(){
    const[show, setShow] = useState(false);
    const handleDrow = () => setShow(!show);
    
    return(
        <>
        <ThemeProvider theme={theme}>
            <Button onClick={handleDrow} color="secondary">ドロワー</Button>
            <Grid container spacing={12} color="secondary">
                                        <Button variant="contained" fullWidth></Button>
                                    </Grid>
            <Drawer anchor="left" open={show} color="primary">
                <Box sx={{height: "50vh"}} onClick={handleDrow} color="primary">
                    <List>
                        {menu.map(obj => {
                            const Icon = obj.icon;
                            return(
                                <ListItem key={obj.title}>
                                    <ListItemButton href={obj.href}>
                                        <ListItemIcon color="primary"><Icon /></ListItemIcon>
                                        <ListItemText primary={obj.title} />
                                    </ListItemButton>
                                </ListItem>
                            );
                        })}
                    </List>
                </Box>
            </Drawer>
            </ThemeProvider>
        </>
    );
}