import { z } from "zod";
import { PrivacyEnum } from "../../common/enum/index.js";
import { generalValidationFields } from "../../common/utils/validation.js";

const { objectId, file } = generalValidationFields;

const content = z.string().trim().min(1).max(2000);

export const createPost = z
    .object({
        body: z.strictObject({
            content: content.optional(),
            // Form Text Values
            allowShare: z.union([z.boolean(), z.stringbool()]).optional(),
            privacy: z.coerce.number().optional(),
            mentions: z.array(objectId).max(20).optional()
        }),
        files: z.array(file).optional()
    })
    .superRefine((data, ctx) => {
        if (!data.body.content?.length && !data.files?.length) {
            ctx.addIssue({
                code: "custom",
                path: ["body", "content"],
                message: "content is required"
            });
        }

        // Remove Duplicate Mentions
        if (data.body.mentions?.length) {
            data.body.mentions = [...new Set(data.body.mentions)];
        }

        if (data.body.privacy !== undefined && !Object.values(PrivacyEnum).includes(data.body.privacy)) {
            ctx.addIssue({
                code: "custom",
                path: ["body", "privacy"],
                message: "Invalid privacy"
            });
        }
    });

export const postIdOnly = z.object({
    params: z.strictObject({ postId: objectId })
});

export const updatePost = z.object({
    params: z.strictObject({ postId: objectId }),
    body: z.strictObject({ content: content.optional() })
});

export const getFeed = z.object({
    query: z.strictObject({
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(10)
    })
});
