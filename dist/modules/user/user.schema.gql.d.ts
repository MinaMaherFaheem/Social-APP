declare class UserGQLSchema {
    private userResolver;
    constructor();
    registerQuery: () => {
        sayHi: {
            type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
            description: string;
            resolve: (parent: unknown, args: {
                name: string;
            }, context: import("../graphql/schema.interface.gql").IAuthGraph) => Promise<string>;
        };
        allUsers: {
            type: import("graphql").GraphQLList<import("graphql").GraphQLObjectType<import("mongoose").Document<unknown, {}, import("../../models").IUser, {}, {}> & import("../../models").IUser & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            }, any>>;
            args: {
                name: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
                };
                gender: {
                    type: import("graphql").GraphQLEnumType;
                };
            };
            resolve: (parent: unknown, args: {
                gender: import("../../models").GenderEnum;
            }, context: import("../graphql/schema.interface.gql").IAuthGraph) => Promise<import("../../models").HUserDocument[]>;
        };
        searchUser: {
            type: import("graphql").GraphQLOutputType;
            args: {
                email: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<string, string>>;
                    description: string;
                };
            };
            resolve: (parent: unknown, args: {
                email: string;
            }) => {
                message: string;
                statusCode: number;
                data: import("./user.service").IUser;
            };
        };
    };
    registerMutation: () => {
        addFollower: {
            type: import("graphql").GraphQLList<import("graphql").GraphQLObjectType<import("mongoose").Document<unknown, {}, import("../../models").IUser, {}, {}> & import("../../models").IUser & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            }, any>>;
            args: {
                friendId: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
                myId: {
                    type: import("graphql").GraphQLNonNull<import("graphql").GraphQLScalarType<number, number>>;
                };
            };
            resolve: (parent: unknown, args: {
                friendId: number;
                myId: number;
            }) => import("./user.service").IUser[];
        };
    };
}
declare const _default: UserGQLSchema;
export default _default;
//# sourceMappingURL=user.schema.gql.d.ts.map