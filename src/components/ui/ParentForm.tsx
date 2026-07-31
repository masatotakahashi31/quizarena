import { useRef } from "react";
import MyTextBox, { type MyTextBoxHandle } from "./MyTextBox";

export default function ParentForm() {
  // MyTextBoxHandle型のrefを用意する(公開されているのはfocusメソッドだけ)
  const nameBoxRef = useRef<MyTextBoxHandle>(null);

  const handleFocusClick = () => {
    // MyTextBox内部のinputに直接フォーカスを当てる
    nameBoxRef.current?.focus();
  };

  return (
    <div>
      <MyTextBox label="名前" ref={nameBoxRef} />
      <button onClick={handleFocusClick}>名前欄にフォーカス</button>
    </div>
  );
}