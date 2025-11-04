import { Box, Text } from "ink";
import React from "react";
import { ObjectValue } from "../../types";
import { isStructValue } from "../../utils";
import { AnyValueDisplay } from "./AnyValueDisplay";
import { ArrayItemCursor, Cursor } from "./Cursor";
import { Indent } from "./Indent";

const ObjectKey: React.FC<{ keyName: string }> = ({ keyName }) => (
    <Text>{keyName}: </Text>
);

export const ObjectValueDisplay: React.FC<{
    value: ObjectValue,
    indent: number,
    path: string[],
    inline?: boolean
}> = ({ value, path, indent, inline }) => {
    return (
        <Box flexDirection="column">
            {Object.entries(value).map(([key, item], index) => {
                const itemPath = [...path, key];
                const dir = isStructValue(item) ? "column" : "row";
                return (
                    <Box key={key} flexDirection={dir}>
                        <Box>
                            <Indent level={indent} />
                            {(() => {
                                if (!inline) return <Cursor path={itemPath} />;
                                if (index === 0) return <ArrayItemCursor path={itemPath} />;
                                return <Cursor path={itemPath}><Text>{"  "}</Text></Cursor>
                            })()}
                            <ObjectKey keyName={key} />
                        </Box>
                        <AnyValueDisplay value={item} path={itemPath} indent={indent + 1} />
                    </Box>
                )
            })}
        </Box>
    )
}

