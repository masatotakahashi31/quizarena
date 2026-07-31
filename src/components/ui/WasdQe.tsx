import {useReducer} from "react"
import { Button, Grid } from "@mui/material";
import { useState } from "react";

type HookReducerUpProps = {
    init: number;
    note: Text,
    pen: Text,
    k: Text,
    j: Text,
}


export default function MaterialGrid() {
    const [show, setShow] = useState(false);
    // ボタンクリックで表示・非表示を切り替え
    const handleClick = () => setShow(!show);

    // コールバックRef
    const callbackRef = (elem: HTMLInputElement | null) => elem?.focus();

    return (
        <>
            <div>
                <h1>商品一覧</h1>
            </div>

            
            <Grid container spacing={2}>
                <Grid size={6}>
                    <label>ノート</label>
                    <Button onClick={handleClick} variant="contained" fullWidth>カートに追加</Button>
                </Grid>
                <Grid size={6}>
                    <label>ボールペン</label>
                    <Button onClick={handleClick} variant="contained" fullWidth>カートに追加</Button>
                </Grid>
                <Grid size={6}>
                    <label>消しゴム</label>
                    <Button onClick={handleClick} variant="contained" fullWidth>カートに追加</Button>
                </Grid>
                <Grid size={6}>
                    <label>定規</label>
                    <Button onClick={handleClick} variant="contained" fullWidth>カートに追加</Button>
                </Grid>
            </Grid>

            <div>
                <h1>カートの中身</h1>
                { show &&
                <div>
                    <label>ノート１</label>
                </div>
            }
            </div>
        </>
    );
}