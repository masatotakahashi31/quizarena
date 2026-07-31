import MyButton from "./MyButton";

// 基本情報を宣言
export default {
    title: 'MyApp/MyButton',
    component: MyButton,
};

// Indexストーリーを追加
export const Index = {
    render: () => <MyButton
        primary
        size="medium"
        label="ボタン"
        onClick={() => { console.log('Hello Storybook!!'); }}
    />
};

// Whiteストーリーを追加
export const White = {
    render: () => <MyButton
        size="small"
        label="ボタン"
        backgroundColor="#fff"
    />
};

export const White2 = {
    render: () => <MyButton
        size="small"
        label="ボタン"
        backgroundColor="#000000"
    />
};