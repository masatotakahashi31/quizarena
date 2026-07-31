import { createContext } from "react";

// コンテキストに渡すためのオブジェクトを準備
export type MyAppContextConfig = {
    title: string,
    lang: string,
}

// コンテキストを初期化
const MyAppContext = createContext<MyAppContextConfig | undefined>(undefined);
export default MyAppContext;