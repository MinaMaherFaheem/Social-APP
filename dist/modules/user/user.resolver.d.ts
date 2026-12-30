import { GenderEnum, HUserDocument } from "../../models";
import { IAuthGraph } from "../graphql/schema.interface.gql";
import { IUser } from "./user.service";
export declare class UserResolver {
    private userService;
    constructor();
    welcome: (parent: unknown, args: {
        name: string;
    }, context: IAuthGraph) => Promise<string>;
    allUsers: (parent: unknown, args: {
        gender: GenderEnum;
    }, context: IAuthGraph) => Promise<HUserDocument[]>;
    search: (parent: unknown, args: {
        email: string;
    }) => {
        message: string;
        statusCode: number;
        data: IUser;
    };
    addFollower: (parent: unknown, args: {
        friendId: number;
        myId: number;
    }) => IUser[];
}
//# sourceMappingURL=user.resolver.d.ts.map