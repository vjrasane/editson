import { Box } from "ink";
import React from "react";

export const Indent: React.FC<{ level: number }> = ({ level }) => {
    return (
        <Box width={Math.max(level, 0) * 2}></Box> 
    );
}
