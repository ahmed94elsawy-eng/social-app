import crypto from "node:crypto";
import { model, Schema } from "mongoose";
import { INotification } from "../interface/notification.interface";

const notificationSchema = new Schema<INotification>(
    {
        notification_id: {
            type: String,
            required: true,
            unique: true,
            index: true,
            default: () => crypto.randomUUID(),
        },
        recipient_id: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        sender_id: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        type: {
            type: String,
            enum: [
                "LIKE_POST",
                "COMMENT_POST",
                "FRIEND_REQUEST",
                "FRIEND_ACCEPTED",
                "SYSTEM",
            ],
            required: true,
        },
        target_id: {
            type: Schema.Types.Mixed, 
            default: null,
        },
        is_read: {
            type: Boolean,
            default: false,
            index: true,
        },
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at",
        },
    }
);

notificationSchema.index({ recipient_id: 1, is_read: 1, created_at: -1 });

export const Notification = model<INotification>("Notification", notificationSchema);