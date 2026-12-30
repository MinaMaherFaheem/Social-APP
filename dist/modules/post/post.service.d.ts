import type { Request, Response } from "express";
import { AvailabilityEnum, HPostDocument, LikeActionEnum } from "../../models/post.model";
import { HUserDocument } from "../../models/user.model";
import { Types } from "mongoose";
export declare const postAvailability: (user: HUserDocument) => ({
    availability: AvailabilityEnum;
    createdBy?: never;
    tags?: never;
} | {
    availability: AvailabilityEnum;
    createdBy: Types.ObjectId;
    tags?: never;
} | {
    availability: AvailabilityEnum;
    createdBy: {
        $in: Types.ObjectId[];
    };
    tags?: never;
} | {
    createdBy?: never;
    availability: {
        $ne: AvailabilityEnum;
    };
    tags: {
        $in: Types.ObjectId;
    };
})[];
export declare class PostService {
    private userModel;
    private postModel;
    constructor();
    createPost: (req: Request, res: Response) => Promise<Response>;
    updatePost: (req: Request, res: Response) => Promise<Response>;
    likePost: (req: Request, res: Response) => Promise<Response>;
    postList: (req: Request, res: Response) => Promise<Response>;
    allPosts: ({ page, size }: {
        page: number;
        size: number;
    }, authUser: HUserDocument) => Promise<{
        docsCount?: number;
        limit?: number;
        pages?: number;
        currentPage?: number | undefined;
        result: HPostDocument[];
    }>;
    likeGraphPost: ({ postId, action }: {
        postId: string;
        action: LikeActionEnum;
    }, authUser: HUserDocument) => Promise<HPostDocument>;
}
export declare const postService: PostService;
//# sourceMappingURL=post.service.d.ts.map