import {ErrorBoundary} from "react-error-boundary"
import ErrorThrow from "./ErrorThorw";

export default function ErrorRoot(){
    return(
        <>
            <h3>error boundaryの基本</h3>
            <ErrorBoundary fallback={<div>エラーが発生しました</div>}>
                <ErrorThrow />
            </ErrorBoundary>
        </>
    );
}