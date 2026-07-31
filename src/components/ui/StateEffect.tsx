import { useEffect, useState } from "react";

type StateEffectProps = {
    init: number
}

export default function StateEffect({init}: StateEffectProps){
    const [count, setCount] = useState(init);
    const [dummy, setDummy] = useState(0);

    const handleClick = () => {
        setCount(count + 1);
        console.log(count);
    };
    const handleDummyClick = () => setDummy(dummy + 1);

    return(
        <>
            <button onClick={handleDummyClick}>Dummy</button>
            <button onClick={handleClick}>カウント</button>
            <p>{dummy}回クリックされました(dummy)</p>
            <p>{count}回クリックされました</p>
        </>
    );
}