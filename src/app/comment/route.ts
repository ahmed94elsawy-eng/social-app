import { Router } from "express";
import container from "../../lib/di/container";
import { CommentController } from "./controller/comment.controller";
import { TOKENS } from "../../lib/di/tokens";
import { authGuard } from "../../lib/auth/authGard";

const commentController = container.resolve<CommentController>(TOKENS.CommentController);

export const commentRouter = Router();

commentRouter.post("/post/:postId", authGuard, commentController.create);
commentRouter.get("/post/:postId", authGuard, commentController.getPostComments);
commentRouter.get("/:id", authGuard, commentController.getById);
commentRouter.patch("/:id", authGuard, commentController.update);
commentRouter.delete("/:id", authGuard, commentController.delete);