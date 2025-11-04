import React from "react";
import { AnyValue } from "../../types";
import { AnyValueDisplay } from "./AnyValueDisplay";

export const Display: React.FC<{
    value: AnyValue
}> = ({ value }) => {
    return (
        <AnyValueDisplay value={value} path={[]} />
    );
}
