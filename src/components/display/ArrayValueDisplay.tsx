import { Box } from "ink";
import React, { useContext } from "react";
import { ConfigContext } from "../../config";
import { ArrayValue } from "../../types";
import { isObjectValue, isStructValue } from "../../utils";
import { AnyValueDisplay } from "./AnyValueDisplay";
import { ArrayItemCursor } from "./Cursor";
import { Indent } from "./Indent";
import { ObjectValueDisplay } from "./ObjectValueDisplay";

const ArrayItemDisplay: React.FC<{
    item: any
    indent: number
    path: string[]
}> = ({ item, indent, path }) => {
    const { inlineArrayItems } = useContext(ConfigContext);
    const isStruct = isStructValue(item);
    const isObject = isObjectValue(item);
    let dir: "row" | "column";
    let itemIndent: number;
    if (inlineArrayItems || !isStruct) {
        dir = "row";
        itemIndent = indent - 1;
    } else {
        dir = "column";
        itemIndent = indent + 1;
    }
    return (
        <Box flexDirection={dir}>
            <Box>
                <Indent level={indent - 1} />
                {(() => {
                    if (isObject && inlineArrayItems) return null
                    return <ArrayItemCursor path={path} />
                })()}
            </Box>
            {(() => {
                if (isObject && inlineArrayItems)
                    return <ObjectValueDisplay value={item} path={path} indent={itemIndent} inline />
                return <AnyValueDisplay value={item} path={path} indent={itemIndent} />
            })()}
        </Box>
    )
}

export const ArrayValueDisplay: React.FC<{
    value: ArrayValue
    indent: number
    path: string[]
}> = ({ value, path, indent }) => {
    return (
        <Box flexDirection="column">
            {value.map((item, index) => {
                const itemPath = [...path, String(index)];
                return <ArrayItemDisplay key={index} item={item} path={itemPath} indent={indent} />
            })}
        </Box>
    )
}
