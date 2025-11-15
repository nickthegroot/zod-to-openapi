import { ZodUnion } from 'zod';
import { MapNullableOfArray, MapSubSchema, ReferenceObject, SchemaObject } from '../types';
import { UnionPreferredType } from '../zod-extensions';
export declare class UnionTransformer {
    private options?;
    constructor(options?: {
        unionPreferredType?: UnionPreferredType;
    } | undefined);
    transform(zodSchema: ZodUnion, mapNullableOfArray: MapNullableOfArray, mapItem: MapSubSchema): SchemaObject | ReferenceObject;
    private wrapSchemaInUnion;
    private flattenUnionTypes;
    private unwrapNullable;
}
