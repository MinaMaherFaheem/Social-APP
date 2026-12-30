import { GraphQLEnumType, GraphQLList, GraphQLNonNull, GraphQLObjectType } from "graphql";
export declare const GraphQLGenderEnum: GraphQLEnumType;
export declare const GraphQLProviderEnum: GraphQLEnumType;
export declare const GraphQLRoleEnum: GraphQLEnumType;
export declare const GraphQLOneUserResponse: GraphQLObjectType<import("mongoose").Document<unknown, {}, import("../../models").IUser, {}, {}> & import("../../models").IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
export declare const welcome: GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
export declare const allUsers: GraphQLList<GraphQLObjectType<import("mongoose").Document<unknown, {}, import("../../models").IUser, {}, {}> & import("../../models").IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>>;
export declare const search: import("graphql").GraphQLOutputType;
export declare const addFollower: GraphQLList<GraphQLObjectType<import("mongoose").Document<unknown, {}, import("../../models").IUser, {}, {}> & import("../../models").IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>>;
//# sourceMappingURL=user.types.gql.d.ts.map