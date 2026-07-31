import { useImperativeHandle, useRef } from "react";

// 1. 親に対して「何を公開するか」を定義する型
export interface MyTextBoxHandle {
    focus: () => void;
}

type MyTextBoxProps = {
    label: string;
    // 親から受け取る ref は MyTextBoxHandle 型であることを明示
    ref?: React.Ref<MyTextBoxHandle>;
};

export default function MyTextBox({label, ref}: MyTextBoxProps) {
    // 2. このコンポーネント内部で使う DOM への参照
    const inputRef = useRef<HTMLInputElement>(null);

    // 3. 親コンポーネントに対して公開するオブジェクトを定義
    useImperativeHandle(ref, () => {
        return {
            focus() {
                inputRef.current?.focus();
            },
        }
    });

    return (
        <label>
            {label}:
            {/* 4. ここには親の ref ではなく、内部の inputRef を渡す！ */}
            <input type="text" size={15} ref={inputRef} />
        </label>
    );
}