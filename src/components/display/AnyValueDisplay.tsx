import React from "react";
import { AnyValue } from "../../types";
import { isPrimitiveValue } from "../../utils";
import { PrimitiveValueDisplay } from "./PrimitiveValueDisplay";
import { ArrayValueDisplay } from "./ArrayValueDisplay";
import { ObjectValueDisplay } from "./ObjectValueDisplay";

export const AnyValueDisplay: React.FC<{
    value: AnyValue
    indent?: number
    path?: string[]
}> = ({ value, path = [], indent = 0 }) => {
    if (isPrimitiveValue(value)) 
       return <PrimitiveValueDisplay value={value} />;
    if (Array.isArray(value)) 
        return <ArrayValueDisplay value={value} path={path} indent={indent} />;
    if (typeof value === "object") 
        return <ObjectValueDisplay value={value} path={path} indent={indent} />;
    return null 
}
