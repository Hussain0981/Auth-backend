import { authService } from "../services/auth.service.js";
import { successRes, errorRes } from '../utils/apiResponse.js';

const loginUser = async (req, res) => {
    try {
        const user = await authService.userLogin(req.body);
        return successRes(res, user, 200);
    } catch (err) {
        return errorRes(res, err.message, 400);
    }
};

const signupUser = async (req, res) => {
    try {
        const user = await authService.userSignup(req.body);

        return successRes(res, user, 201);
    } catch (err) {
        return errorRes(res, err.message, 400);
    }
};

export const authController = {
    loginUser,
    signupUser
};
