import { PrivacyEnum } from "../enum/index.js";
import type { IPost } from "../interface/index.js";

// Post Visibility
export const canViewPost = ({
    post,
    viewerId,
    ownerFriends = []
}: {
    post: Pick<IPost, "userId" | "privacy">;
    viewerId: string;
    ownerFriends?: unknown[];
}): boolean => {
    if (String(post.userId) === viewerId) return true;
    if (post.privacy === PrivacyEnum.ONLY_ME) return false;
    if (post.privacy === PrivacyEnum.FRIENDS) return ownerFriends.some((id) => String(id) === viewerId);
    return true;
};
