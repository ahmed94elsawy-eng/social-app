import { z } from "zod";

const title = z.string().trim().min(1, "Title is required").max(120, "Title is too long");
const content = z.string().trim().min(1, "Content is required").max(200, "Content is too long");
const allowsComments = z.boolean();

export const createPostSchema = z.strictObject({
    title: title.optional(),
    content,
    allowsComments: allowsComments.optional(),
});

export const updatePostSchema = z
    .strictObject({
        title: title.optional(),
        content: content.optional(),
        allowsComments: allowsComments.optional(),
    })
    .refine(
        (data) =>
            data.title !== undefined ||
            data.content !== undefined ||
            data.allowsComments !== undefined,
        {
            message: "At least one field (title, content, allowsComments) is required",
        }
    );