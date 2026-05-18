import { useState } from "react";

export function UndefinedExample() {
    const [value] = useState<{ prop?: string }>({});

    return (
        <div>
            <p>{value.prop!.length}</p>
        </div>
    );
}

export default UndefinedExample;