export default function ErrorEvent(){
    const handleClick = () => {
        throw new Error("An Error in MyApp");
    };
    return(
        <button type="button" onClick={handleClick}>エラー出力</button>
    );
}