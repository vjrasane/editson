import { PrimitiveValue, StructValue } from "./types";

export const isPrimitiveValue = (value: unknown): value is PrimitiveValue => {
    return (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean" ||
        value === null ||
        value === undefined
    );
};

export const isStructValue = (value: unknown): value is StructValue => {
    return (
        typeof value === "object" &&
        value !== null
    );
}
