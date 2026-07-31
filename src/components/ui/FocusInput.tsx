import { useRef } from "react";

export default function FoucsInput() {

    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {inputRef.current?.focus();};

    return (
        <>
            <input ref={inputRef} type="text"></input>
            <button onClick={handleClick}>入力欄にフォーカス</button>
        </>
    );
}




