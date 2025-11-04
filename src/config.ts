import { merge } from "lodash";
import React from "react";
import { DeepPartial } from "./types";

const defaultConfig = {
    indentSize: 2,
    inlineArrayItems: true,
    arrayItemPrefix: "-",
    cursor: "▶",
}

export type Config = typeof defaultConfig;

const mergeConfig = (userConfig: DeepPartial<Config>): Config => {
    return merge({}, defaultConfig, userConfig);
}

export const getConfig = (userConfig?: DeepPartial<Config>): Config => {
    if (!userConfig) return defaultConfig;
    return mergeConfig(userConfig);
}

export const ConfigContext = React.createContext<Config>(defaultConfig);
