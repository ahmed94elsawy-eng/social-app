import { Router } from "express";
import container from "../../lib/di/container";
import { PostController } from "./controller/post.controller";
import { TOKENS } from "../../lib/di/tokens";
import { authGuard } from "../../lib/auth/authGard";

const postController = container.resolve<PostController>(TOKENS.PostController);

export const postRouter = Router();

postRouter.post("/", authGuard, postController.create);
postRouter.get("/my-posts", authGuard, postController.getMyPosts);
postRouter.get("/:id", authGuard, postController.getById);
postRouter.patch("/:id", authGuard, postController.update);
postRouter.delete("/:id", authGuard, postController.delete);