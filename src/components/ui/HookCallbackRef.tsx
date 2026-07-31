import {useEffect, useRef, useState} from "react";

export default function HookcallbackRef(){
    const[show, setShow] = useState(false);
    const handleclick = () => setShow(!show);
    
    const callbackRef = (elem: HTMLInputElement | null) => elem?.focus();

    return(
        <>
            <div>
                <label htmlFor="name">
                    名前:
                </label>
                <input id="name" type="text"></input>
            </div>
            <div>
                <label htmlFor="email">
                    メールアドレス:
                </label>
                <input id="email" type="text"></input>
                <button onClick={handleclick}>表示</button>
            </div>
            {show &&
            <div>
                <label htmlFor="addles">
                    住所:
                </label>
                <input id="addles" type="text" ref={callbackRef}></input>
            </div>
            }
        </>
    );
}