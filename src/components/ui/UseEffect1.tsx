import { useState, useEffect } from "react";

export default function TimerComponent() {
  // 2. Stateを定義する
  const [count, setCount] = useState(10); 

  useEffect(() => {

    const timerId = setInterval(() => {
      setCount((c) => c - 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, ); 

  return (
    <div>
      <p>残り時間: {count}秒</p>
    </div>
  );
}