import { Box, Text } from "ink";
import React from "react";
import { ArrayValue } from "../../types";
import { AnyValueDisplay } from "./AnyValueDisplay";
import { Indent } from "./Indent";

const ArrayItemPrefix: React.FC = () => <Text>- </Text>;

export const ArrayValueDisplay: React.FC<{
    value: ArrayValue
    indent: number
    path: string[]
}> = ({ value, path, indent }) => {
    return (
        <Box flexDirection="column">
            {value.map((item, index) => {
                const itemPath = [...path, String(index)];
                return (
                    <Box key={index} flexDirection="row">
                        <Box>
                            <Indent level={indent - 1} />
                            <ArrayItemPrefix />
                        </Box>
                        <AnyValueDisplay value={item} path={itemPath} indent={indent - 1} />
                    </Box>
                )
            })}
        </Box>
    )
}
