import { useState, useTransition } from "react";
import { books } from "./books";
import { comments } from "./comments";
import { BookDetails, CommentList } from "./HookTransitionChild";
import type { Comment } from './comment';

export default function HookTransition() {
    // 選択された書籍(isbn)と対応するコメント(comments)
    const [isbn, setIsbn] = useState('');
    const [darkMode, setDarkMode] = useState(false);
    const [commentList, setCommentList] = useState<Array<Comment>>([]);
    // トランジションを利用する
    const [isPending, startTransition] = useTransition();
    // 選択ボックスの変更に応じてStateを反映
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newIsbn = e.target.value;
        // isbnは即座に更新する(BookDetailsをすぐに切り替えたいため)
        setIsbn(newIsbn);

        // commentListの計算(重い処理)だけを、優先度の低い更新として扱う
        startTransition(() => {
            setCommentList(comments.filter(c => c.isbn === newIsbn));
        });
    };

    return (
        <div style={{ background: darkMode ? '#333' : '#fff', color: darkMode ? '#fff' : '#000' }}>
            <button onClick={() => setDarkMode(prev => !prev)}>
                ダークモード切替(現在: {darkMode ? 'ON' : 'OFF'})
            </button>
            <hr />
            <select onChange={handleChange}>
                <option value="">選択してください</option>
                {books.map(b => (
                    <option key={b.isbn} value={b.isbn}>{b.title}</option>
                ))}
            </select>
            <BookDetails isbn={isbn} />
            <hr />
            <CommentList src={commentList} isPending={isPending} />
        </div>
    );
}