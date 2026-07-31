import { memo } from "react";

type MyButtonProps = {
    id: string;
    handleClick: () => void;
    children: React.ReactNode;
}

// カウンターを増減するためのボタン
export const MyButton = memo(({ id, handleClick, children }: MyButtonProps) => {
    // 再描画時にログ
    console.log(`MyButton is called: ${id}`);
    return (
        <button onClick={handleClick}>{children}</button>
    );
});

type MyCounterProps = {
    id: string;
    value: number;
}
// カウンター値を表示するためのラベル
export const MyCounter = memo(({ id, value }: MyCounterProps) => {
    // 再描画時にログ
    console.log(`MyCounter is called: ${id}`);
    return (
        <p>現在値: {value}</p>
    );
});