import { HPostDocument, LikeActionEnum } from "../../models";
import { IAuthGraph } from "../graphql/schema.interface.gql";
export declare class PostResolver {
    private postService;
    constructor();
    allPosts: (parent: unknown, args: {
        page: number;
        size: number;
    }, context: IAuthGraph) => Promise<{
        docsCount?: number;
        limit?: number;
        pages?: number;
        currentPage?: number | undefined;
        result: HPostDocument[];
    }>;
    likePost: (parent: unknown, args: {
        postId: string;
        action: LikeActionEnum;
    }, context: IAuthGraph) => Promise<HPostDocument>;
}
//# sourceMappingURL=post.resolver.d.ts.map