import React from "react";
import { Config } from "../config";
import { NavigationContext } from "../navigation";
import { AnyValue, DeepPartial } from "../types";
import { Display } from "./display/Display";


export const Editor: React.FC<{ value: AnyValue, config?: DeepPartial<Config> }> = ({
    value, config
}) => {
    const [selectedPath, setSelectedPath] = React.useState<string[] | null>(null);
    return (
        <NavigationContext.Provider value={selectedPath}>
            <Display value={value} config={config} />
        </NavigationContext.Provider>
    );
}
