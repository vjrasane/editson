import React from "react";
import { AnyValue } from "../types";
import { Display } from "./display/Display";


export const Editor: React.FC<{ value: AnyValue }> = ({
    value
}) => {
    return (
        <Display value={value} />
    );
}
