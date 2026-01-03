import { User } from '../models/user.model.js'
import { ENV } from '../config/env.js'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

const userSignup = async (data) => {
    if (!data) {
        throw new Error('Please fill all Inputs')
    }

    const { username, email, password, confirm_password, role } = data;

    const user = await User.findOne({ email });
    if (user) {
        throw new Error('User already registered')
    }

    if (password !== confirm_password) {
        throw new Error('Password not match')
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = new User({
        username,
        email,
        role,
        password: hash
    });

    const addedUser = await newUser.save();
    const userObj = addedUser.toObject();
    delete userObj.password;
    return userObj;
};

const userLogin = async (data) => {
    const { email, password } = data;

    // check user are exist
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error('Email or password is incorrect')
    }

    // check password
    const isCorrect = await bcrypt.compare(password, user.password)
    if (!isCorrect) {
        throw new Error('Email or password is incorrect')
    }

    // generate jwt token
    const token = jwt.sign(
        { email: user.email, id: user._id },
        ENV.SECRET_CODE,
        { expiresIn: "1h" }
    )

    const userObj = user.toObject();
    delete userObj.password;
    const userWithToken = {
        ...userObj,
        token
    };

    return userWithToken;

}

export const authService = {
    userLogin,
    userSignup
}