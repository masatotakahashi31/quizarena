import { useState, type ReactNode } from "react";
import { CssBaseline } from '@mui/material';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { amber, grey } from "@mui/material/colors";
import ThemeContext, { type ThemeContextConfig } from "./ThemeContext";

// Propsの型を定義
type MyThemeProviderProps = {
    children: ReactNode;
};

export default function MyThemeProvider({children}: MyThemeProviderProps) {
    const [mode, setMode] = useState<"light" | "dark">('light');
    // コンテキストに引き渡す情報を準備
    const themeConfig: ThemeContextConfig = {
        mode,
        toggleMode: () => {
            setMode(prev =>
                prev === 'light' ? 'dark' : 'light'
            );
        }
    };
    // テーマ定義
    const theme = createTheme({
        palette: {
            mode,
            // mode値に応じてテーマを切り替え
            ...(mode === 'light'
                ? {
                    primary: amber,
                }
                : {
                    primary: {
                        main: grey[500],
                        contrastText: '#fff'
                    },
                    background: {
                        default: grey[900],
                        paper: grey[900],
                    },
                }
            ),
        },
    });
    return (
        <ThemeContext value={themeConfig}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeContext>
    );
}