import { useReducer } from "react";

type HookReducerProps = {
    init: number;
}

export default function HookReducer({init}: HookReducerProps) {
    // State & Reducerの準備
    const [state, dispatch] = useReducer(
        (state, action) => {
            switch (action.type) {
                case 'update':
                    return { count: state.count + 1};
                default:
                    return  state;
            }
        },
        // Stateの初期値
        {
            count: init,
        }
    );

    // Reducer経由でStateを更新
    const handleClick = () => {
        dispatch({ type: 'update' });
    };

    return (
        <>
            <button onClick={handleClick}>カウント</button>
            <p>{state.count}回クリックされました</p>
        </>
    );
}