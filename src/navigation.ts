import React from "react";
import { AnyValue, StructValue } from "./types";
import { isArrayValue, isObjectValue, isStructValue } from "./utils";

export const NavigationContext = React.createContext<string[] | null>(null);

const getAtPath = (path: string[], root: AnyValue): AnyValue => {
    if (!path.length) return root;
    if (!isStructValue(root)) return root;
    const [first, ...rest] = path;
    if (!first) return root;
    if (isObjectValue(root))
        return getAtPath(rest, root[first]);
    return getAtPath(rest, root[+first]);
}

const getParentPath = (path: string[]): string[] => {
    if (!path.length) return [];
    return path.slice(0, -1);
}

const getInitialChildKey = (root: AnyValue): string | undefined => {
    if (isObjectValue(root)) {
        const [first] = Object.keys(root);
        if (!first) return undefined;
        return first;
    }
    if (Array.isArray(root) && root.length > 0) {
        return String(0)
    }
    return undefined;
}

const getSiblingPath = (path: string[], root: StructValue, dir: 1 | -1): string[] | undefined => {
    if (!path.length) return undefined;

    const parentPath = getParentPath(path);
    const parent = getAtPath(parentPath, root);
    if (!isStructValue(parent)) return undefined;

    const currentKey = path[path.length - 1];
    if (!currentKey) return undefined;

    const siblings = Object.keys(parent);
    const currentIndex = siblings.indexOf(currentKey);

    const nextSibling = siblings[currentIndex + dir];
    if (!nextSibling) return undefined;

    return [...parentPath, nextSibling];
}


const getMaybeSiblingPath = (path: string[], root: StructValue, dir: 1 | -1): string[] | undefined => {
    if (!path.length) return undefined;
    const nextSibling = getSiblingPath(path, root, dir);
    if (nextSibling) return nextSibling;

    return getMaybeSiblingPath(getParentPath(path), root, dir);
}

const getDeepestArrayItemPath = (path: string[], root: StructValue): string[] => {
    const current = getAtPath(path, root);
    const childKey = getInitialChildKey(current);
    if (!childKey) return path;
    const childPath = [...path, childKey];
    if (isObjectValue(current)) return childPath;
    return getDeepestArrayItemPath(childPath, root);
}

export const getNextPath = (path: string[], root: StructValue): string[] => {
    if (!path.length) return path;
    const current = getAtPath(path, root);
    const childKey = getInitialChildKey(current);
    if (childKey) return [...path, childKey];

    const nextPath = getMaybeSiblingPath(path, root, 1);
    if (!nextPath) return path;

    if (!isArrayValue(getAtPath(nextPath, root))) return nextPath;
    return getDeepestArrayItemPath(nextPath, root);
}
