
export type ObjectValue = { [key: string]: AnyValue };
export type ArrayValue = AnyValue[];
export type StructValue = ObjectValue | ArrayValue;
export type NullishValue = null | undefined;
export type PrimitiveValue = string | number | boolean | NullishValue;
export type AnyValue = StructValue | PrimitiveValue;
