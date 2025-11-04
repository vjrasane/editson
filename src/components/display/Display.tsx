import React, { useMemo } from "react";
import { Config, ConfigContext, getConfig } from "../../config";
import { AnyValue, DeepPartial } from "../../types";
import { AnyValueDisplay } from "./AnyValueDisplay";

export const Display: React.FC<{
    value: AnyValue, config?: DeepPartial<Config>
}> = ({ value, config }) => {
    const actualConfig = useMemo(() => getConfig(config), []);
    return (
        <ConfigContext.Provider value={actualConfig}>
            <AnyValueDisplay value={value} path={[]} />
        </ConfigContext.Provider>
    );
}
