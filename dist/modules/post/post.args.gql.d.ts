import { GraphQLEnumType, GraphQLNonNull } from "graphql";
export declare const allPosts: {
    page: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
    };
    size: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
    };
};
export declare const likePost: {
    postId: {
        type: GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
    };
    action: {
        type: GraphQLNonNull<GraphQLEnumType>;
    };
};
//# sourceMappingURL=post.args.gql.d.ts.map