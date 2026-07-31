import { use } from "react";
import MyAppContext from "./MyAppContext";

export function HookContextChildGrand() {
    const context = use(MyAppContext);

    if (!context) {
        return <div>No context provided</div>;
    }

    const { title, lang } = context;

    return (
        <div id="c_child_grand">
            {title} ({lang})
        </div>
    );
}