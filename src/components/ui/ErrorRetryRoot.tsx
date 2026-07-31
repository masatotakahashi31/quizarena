import { ErrorBoundary } from "react-error-boundary";
import ErrorEvent from "./ErrorEvent";
import ErrorFallback from "./ErrorFallback";

export default function ErrorRetryRoot() {
    // リセット時に実行される処理
    const handleReset = () => console.log('Retry!!');

    return (
        <>
            <h3>Error Boundaryの基本</h3>
            <ErrorBoundary
                onReset={handleReset}
                FallbackComponent={ErrorFallback}
            >
                <ErrorEvent />
            </ErrorBoundary>
        </>
    );
}