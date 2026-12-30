declare class PostGqlSchema {
    private postResolver;
    constructor();
    registerQuery: () => {
        allPosts: {
            type: import("graphql").GraphQLObjectType<any, any>;
            args: {
                page: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
                size: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
            };
            resolve: (parent: unknown, args: {
                page: number;
                size: number;
            }, context: import("../graphql/schema.interface.gql").IAuthGraph) => Promise<{
                docsCount?: number;
                limit?: number;
                pages?: number;
                currentPage?: number | undefined;
                result: import("../../models").HPostDocument[];
            }>;
        };
    };
    registerMutation: () => {
        likePost: {
            type: import("graphql").GraphQLObjectType<any, any>;
            args: {
                postId: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
                };
                action: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLEnumType>;
                };
            };
            resolve: (parent: unknown, args: {
                postId: string;
                action: import("../../models").LikeActionEnum;
            }, context: import("../graphql/schema.interface.gql").IAuthGraph) => Promise<import("../../models").HPostDocument>;
        };
    };
}
declare const _default: PostGqlSchema;
export default _default;
//# sourceMappingURL=post.schema.gql.d.ts.map