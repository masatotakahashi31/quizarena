import { memo } from "react";
import { books } from "./books";
import type { Comment } from './comment';

// delayミリ秒だけ処理を遅延するコード
const sleep = (delay: number) => {
    const start = Date.now();
    while (Date.now() - start < delay);
};

type BookDetailsProps = {
    isbn: string;
}

export function BookDetails({ isbn }: BookDetailsProps) {
    const book = books.find(b => b.isbn === isbn);
    
    return (
        <ul>
            <li>ISBN: {book?.isbn}</li>
            <li>書名: {book?.title}</li>
            <li>価格: {book?.price}</li>
            <li>概要: {book?.summary}</li>
            <li>配布サンプル: {(book?.download) ? 'あり' :'なし'}</li>
        </ul>
    );
}

type CommentListProps = {
    src: Comment[];
    isPending: boolean;
}

export const CommentList = memo(({ src, isPending }: CommentListProps) => {
    if (isPending) return <p>Now Loading...</p>
    // 受け取ったコメント情報をリスト表示
    return (
        <ol>
            {src.map(c => <CommentItem key={c.id} src={c}/>)}
        </ol>
    );
});

type CommentItemProps = {
    src: Comment;
}

function CommentItem({src}: CommentItemProps) {
    sleep(300);
    return <li>{src.body} ({src.rank})</li>
}