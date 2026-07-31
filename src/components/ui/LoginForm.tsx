import { Button, Grid, TextField, Paper, Box } from "@mui/material";
// 4つのアイコンを追加インポート
import AppleIcon from "@mui/icons-material/Apple";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";
import XIcon from "@mui/icons-material/X";

export default function LoginForm() {
    return (
        <Box 
            sx={{ 
                minHeight: "100vh", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                bgcolor: "#f4f7f9" 
            }}
        >
            {/* borderRadiusなどの装飾も最低限にしています */}
            <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 400 }}>
                
                <Grid container spacing={2}>
                    
                    <Grid size={12}>
                        ログイン
                    </Grid>
                    <Grid size={12}>
                        アカウント情報を入力してください
                    </Grid>

                    <Grid size={12}>
                        <TextField 
                            label="メールアドレス" 
                            fullWidth 
                        />
                    </Grid>

                    <Grid size={12}>
                        <TextField 
                            label="パスワード" 
                            type="password"
                            fullWidth 
                        />
                    </Grid>

                    <Grid size={12}>
                        <Button 
                            variant="contained" 
                            fullWidth 
                        >
                            サインイン
                        </Button>
                    </Grid>
                    
                    <Grid size={12}>
                        パスワードをお忘れですか？
                    </Grid>

                    {/* === ここから追加したSNSサインインボタン === */}
                    <Grid size={12}>
                        <Button 
                            variant="outlined" 
                            fullWidth 
                            startIcon={<AppleIcon />}
                            sx={{ color: "black", borderColor: "black" }}
                        >
                            Appleでサインイン
                        </Button>
                    </Grid>

                    <Grid size={12}>
                        <Button 
                            variant="outlined" 
                            fullWidth 
                            startIcon={<GitHubIcon />}
                            sx={{ color: "black", borderColor: "black" }}
                        >
                            GitHubでサインイン
                        </Button>
                    </Grid>

                    <Grid size={12}>
                        <Button 
                            variant="outlined" 
                            fullWidth 
                            startIcon={<GoogleIcon />}
                        >
                            Googleでサインイン
                        </Button>
                    </Grid>

                    <Grid size={12}>
                        <Button 
                            variant="outlined" 
                            fullWidth 
                            startIcon={<XIcon />}
                            sx={{ color: "black", borderColor: "black" }}
                        >
                            Xでサインイン
                        </Button>
                    </Grid>

                </Grid>
            </Paper>
        </Box>
    );
}