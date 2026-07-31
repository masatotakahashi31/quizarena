import { HookContextChild } from "./HookContextChild";
import MyAppContext, { type MyAppContextConfig } from "./MyAppContext";

// コンテキストに渡すためのオブジェクトを準備
const config: MyAppContextConfig = {
    title: 'React入門',
    lang: 'ja-JP',
}

export default function HookContext() {
    return (
        <MyAppContext value={config}>
            <div id="c_main">
                <HookContextChild />
            </div>
        </MyAppContext>
    );
}