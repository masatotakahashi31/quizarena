import { useState, useRef } from "react";

export default function ClickCounter() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);

  const handleStateClick = () => {
    setStateCount(stateCount + 1); // 再描画が起きる
  };

  const handleRefClick = () => {
    refCount.current = refCount.current + 1; // 再描画は起きない
    console.log("refCountの現在値:", refCount.current); // コンソールで確認する
  };

  console.log(`コンポーネントが描画されました${stateCount}`);

  return (
    <div>
      <p>useState(画面に表示される): {stateCount}</p>
      <p>useRef(画面には反映されない): {refCount.current}</p>
      <button onClick={handleStateClick}>useStateを増やす</button>
      <button onClick={handleRefClick}>useRefを増やす</button>
    </div>
  );
}