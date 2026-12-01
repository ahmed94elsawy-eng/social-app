import { Document, Types } from "mongoose";

export type NotificationType =
    | "LIKE_POST"
    | "COMMENT_POST"
    | "FRIEND_REQUEST"
    | "FRIEND_ACCEPTED"
    | "SYSTEM";

export interface INotification extends Document {
    notification_id: string;
    recipient_id: Types.ObjectId;
    sender_id: Types.ObjectId;
    type: NotificationType;
    target_id?: Types.ObjectId | string;
    is_read: boolean;
    created_at: Date;
    updated_at: Date;
}