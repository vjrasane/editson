import { Text } from "ink";
import React from "react";
import { PrimitiveValue } from "../../types";

export const PrimitiveValueDisplay: React.FC<{
    value: PrimitiveValue
}> = ({ value }) => {
    let dim = false;
    let color = undefined;
    if (value === null || value === undefined) dim = true;
    else if (typeof value === "boolean") color = value ? "green" : "red";
    else if (typeof value === "string") color = "cyan";
    else if (isNaN(value)) dim = true;
    else if (typeof value === "number") color = "yellow";
    return <Text dimColor={dim} color={color}>{String(value)}</Text>;
}
