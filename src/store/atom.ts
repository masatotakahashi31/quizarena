import { atom } from 'jotai';
import { atomWithReset, atomWithStorage } from 'jotai/utils';

export const counterAtom = atomWithReset(0);

// 1. TODO 1件あたりの型を定義
export type Todo = {
    id: number;
    title: string;
    isDone: boolean;
};

// 2. atom<型名> の形式で定義する
export const todosAtom = atomWithStorage<Todo[]>('todos',[
    {
        id: 1,
        title: 'My TODO',
        isDone: false,
    },
    {
        id: 2,
        title: 'Sample',
        isDone: true,
    },
]);

// 読み取り専用の Atom は自動で型がつくのでそのままでもOK
export const todoLastIdAtom = atom(get => {
    // TODOリスト最後のTODO
    const todos = get(todosAtom);
    // 型定義のおかげで、ここで「id」があることが保証される
    return todos.at(-1)?.id ?? 0;
});
// Todo作成
export const todoAddAtom = atom(
    null,
    (get, set, title: string) => {
        set(todosAtom, [
            ...get(todosAtom),
            {
                id: get(todoLastIdAtom) + 1,
                title,
                isDone: false,
            }
        ]);
    }
);

// Todo更新(済み)
export const todoDoneAtom = atom(
    null,
    (get, set, id: number) => {
        set(todosAtom,
            get(todosAtom).map(item => {
                if (item.id === id) {
                    return {
                        ...item,
                        isDone:  ! item.isDone 
                    };
                } else {
                    return item;
                }
            })
        );
    }
);

// Todo削除
export const todoRemoveAtom = atom(
    null,
    (get, set, id: number) => {
        set(todosAtom,
            get(todosAtom).filter(item => item.id !== id)
        )
    }
);