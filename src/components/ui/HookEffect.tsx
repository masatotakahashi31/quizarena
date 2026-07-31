import { useEffect, useLayoutEffect, useState } from "react";

type HookEffectProps = {
    init: number
}

// delay秒だけ処理を休止するsleep関数
const sleep = (delay: number) => {
    const start = Date.now();
    while (true) {
        if (Date.now() - start > delay) { break; }
    }
};

export default function HookEffect({init}: HookEffectProps) {
    const [count, setCount] = useState(0);

    // 2秒後にState(count)を設定
    // useEffect(() => {
    useLayoutEffect(() => {
        sleep(2000);
        setCount(init);
    }, []);

    return (
        <>
            <p>カウント: {count}</p>
        </>
    );
}