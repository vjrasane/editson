import { Text } from "ink"
import React from "react"
import { ConfigContext } from "../../config"
import { NavigationContext } from "../../navigation"
import { isArrayEqual } from "../../utils"

export const Cursor: React.FC<React.PropsWithChildren<{ path: string[] }>> = ({ path, children }) => {
    const selectedPath = React.useContext(NavigationContext)
    const { cursor } = React.useContext(ConfigContext)
    if (!selectedPath) return children
    const isSelected = isArrayEqual(path, selectedPath)
    if (!isSelected) return children ?? <Text>{"  "}</Text> 
    return <Text color="green">{cursor}{" "}</Text>
}

export const ArrayItemCursor: React.FC<{ path: string[] }> = ({ path }) => {
    const { arrayItemPrefix } = React.useContext(ConfigContext)
    return <Cursor path={path}><Text>{arrayItemPrefix}{" "}</Text></Cursor>
}

