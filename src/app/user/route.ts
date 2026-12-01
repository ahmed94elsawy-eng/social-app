import { Router } from "express";
import container from "../../lib/di/container";
import { UserController } from "./controller/user.controller";
import { TOKENS } from "../../lib/di/tokens";
import { multerUploadSingle } from "../../pkg/media/multer";
import { authGuard } from "../../lib/auth/authGard";

const userController = container.resolve<UserController>(TOKENS.UserController);

export const userRouter = Router();

userRouter.post("/upload-profile-pic", multerUploadSingle("pp"), userController.uploadProfilePic);
userRouter.post("/get-presigned-url", userController.generatePresignedUrl);
userRouter.post("/create-friend-request", authGuard, userController.createFriendRequest)
userRouter.post("/accept-friend-request/:requestId", authGuard, userController.acceptRequest)
userRouter.post("/decline-friend-request/:requestId", authGuard, userController.declineRequest)
userRouter.post("/block-user", authGuard, userController.blockUser)