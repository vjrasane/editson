import { ArrayValue, ObjectValue, PrimitiveValue, StructValue } from "./types";

export const isPrimitiveValue = (value: unknown): value is PrimitiveValue => {
    return (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean" ||
        value === null ||
        value === undefined
    );
};

export const isObjectValue = (value: unknown): value is ObjectValue => {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

export const isStructValue = (value: unknown): value is StructValue => {
    return (
        typeof value === "object" &&
        value !== null
    );
}

export const isArrayValue = (value: unknown): value is ArrayValue => {
    return Array.isArray(value);
}

export const isArrayEqual = (a: any[], b: any[]): boolean => {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}
