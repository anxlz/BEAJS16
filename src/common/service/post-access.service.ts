import { PrivacyEnum } from "../enum/index.js";
import { ForbiddenException, NotFoundException } from "../exception/index.js";
import { PostRepository, UserRepository } from "../repository/index.js";
import { canViewPost } from "../utils/post-privacy.js";

export class PostAccessService {
    constructor(
        private readonly postRepository: PostRepository = new PostRepository(),
        private readonly userRepository: UserRepository = new UserRepository()
    ) {}

    // Find Visible Post
    async getVisiblePost(viewerId: string, postId: string) {
        const post = await this.postRepository.findById(postId, undefined, { lean: true });
        if (!post) {
            throw new NotFoundException("Post not found");
        }

        // Check Friendship
        if (String(post.userId) !== viewerId && post.privacy !== PrivacyEnum.PUBLIC) {
            const owner = await this.userRepository.findById(String(post.userId), "friends", { lean: true });
            if (!canViewPost({ post, viewerId, ownerFriends: owner?.friends })) {
                throw new ForbiddenException("You cannot view this post");
            }
        }
        return post;
    }
}

export const postAccessService = new PostAccessService();
