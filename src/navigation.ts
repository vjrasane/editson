import React from "react";
import { AnyValue, Path, PathSegment, StructValue } from "./types";
import { isArrayValue, isObjectValue, isStructValue } from "./utils";

export const NavigationContext = React.createContext<string[] | null>(null);

const getAtPath = (path: Path, root: AnyValue): AnyValue => {
    if (!path.length) return root;
    if (!isStructValue(root)) return root;
    const [first, ...rest] = path;
    if (first == null) return root;
    if (isObjectValue(root))
        return getAtPath(rest, root[first]);
    return getAtPath(rest, root[+first]);
}

const getParentPath = (path: Path): Path => {
    if (!path.length) return [];
    return path.slice(0, -1);
}

const getInitialChildKey = (root: AnyValue): PathSegment | undefined => {
    if (isObjectValue(root)) {
        const [first] = Object.keys(root);
        if (!first) return undefined;
        return first;
    }
    if (Array.isArray(root) && root.length > 0) {
        return 0
    }
    return undefined;
}

const getSiblingPath = (path: Path, root: StructValue, dir: 1 | -1): Path | undefined => {
    if (!path.length) return undefined;

    const parentPath = getParentPath(path);
    const parent = getAtPath(parentPath, root);
    if (!isStructValue(parent)) return undefined;

    const currentKey = path[path.length - 1];
    if (currentKey == null) return undefined;

    let nextSibling: PathSegment | undefined;
    if (isObjectValue(parent)) {
        const siblings = Object.keys(parent);
        const currentIndex = siblings.indexOf(String(currentKey));
        nextSibling = siblings[currentIndex + dir];
    } else {
        const nextIndex = +currentKey + dir;
        nextSibling = nextIndex >= 0 && nextIndex < parent.length ? nextIndex : undefined;
    }

    if (nextSibling == null) return undefined;

    return [...parentPath, nextSibling];
}

const getRecursiveSiblingPath = (path: Path, root: StructValue, dir: 1 | -1): Path | undefined => {
    if (!path.length) return undefined;
    const nextSibling = getSiblingPath(path, root, dir);
    if (nextSibling) return nextSibling;

    return getRecursiveSiblingPath(getParentPath(path), root, dir);
}

const getDeepestArrayItemPath = (path: Path, root: StructValue): Path => {
    const current = getAtPath(path, root);
    const childKey = getInitialChildKey(current);
    if (childKey == null) return path;
    const childPath = [...path, childKey];
    if (isObjectValue(current)) return childPath;
    return getDeepestArrayItemPath(childPath, root);
}

export const getNextPath = (path: Path, root: StructValue): Path => {
    if (!path.length) return path;
    let nextPath: Path;
    const current = getAtPath(path, root);
    const childKey = getInitialChildKey(current);
    if (childKey != null) nextPath = [...path, childKey];
    else nextPath = getRecursiveSiblingPath(path, root, 1) ?? path;
    const nextParent = getAtPath(getParentPath(nextPath), root);
    if (!isArrayValue(nextParent)) return nextPath;
    return getDeepestArrayItemPath(nextPath, root);
}

export const getPrevPath = (path: Path, root: StructValue): Path => {
    if (!path.length) return path;

    let prevPath = getSiblingPath(path, root, -1);
    if (prevPath != null) return prevPath;
    const parentPath = getParentPath(path);
    const parent = getAtPath(parentPath, root);
    if (!parentPath.length) return path;
    if (isArrayValue(parent)) return getPrevPath(parentPath, root);
    return parentPath
}
