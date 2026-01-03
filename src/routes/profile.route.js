import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { successRes } from "../utils/apiResponse.js";
const profileRouter = Router();

profileRouter.get('/', authMiddleware, (req, res) => {
    return successRes(res, req.user, 200)
});

export default profileRouter;