import { useSetAtom, useAtomValue } from "jotai";
import { useState } from "react";
import { 
    todoAddAtom,
    todoDoneAtom,
    todoRemoveAtom,
    todosAtom
} from "../../store/atom";
import './StateTodo.css';

export default function JotaiTodoUp() {
    const [title, setTitle] = useState('');
    const todo = useAtomValue(todosAtom);
    // セッターを取得
    const todoAdd = useSetAtom(todoAddAtom);
    const todoDone = useSetAtom(todoDoneAtom);
    const todoRemove = useSetAtom(todoRemoveAtom);
    // イベントハンドラー
    const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };
    const handleAdd = () => todoAdd(title);
    const handleDone = (id: number) => todoDone(id);
    const handleRemove = (id: number) => todoRemove(id);

    return (
        <div>
            <label>
                やること:
                <input type="text" name="todo" value={title} onChange={handleChangeTitle} />
            </label>
            <button type="button" onClick={handleAdd}>追加</button>
            <hr />
            <ul>
                {todo.map(item => (
                    <li key={item.id} className={item.isDone ? 'done' : ''}>
                        {item.title}
                        <button type="button" onClick={() => handleDone(item.id)}>
                            {item.isDone ? '未' : '済'}
                        </button>
                        <button type="button" onClick={() => handleRemove(item.id)}>削除</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}