import  httpStatus  from 'http-status';
import bcrypt from 'bcrypt';
import { prisma } from '../../shared/prisma';
import { UserStatus } from '@prisma/client';
import { jwtHelper } from '../../helper/jwtHelper';
import ApiError from '../../errors/ApiError';


const login = async (payload: { email: string, password: string }) => {
    const user = await prisma.user.findUniqueOrThrow({
        where: {
            email: payload.email,
            status: UserStatus.ACTIVE
        }
    })

    const isCorrectPassword = await bcrypt.compare(payload.password, user.password);
    if (!isCorrectPassword) {
        throw new ApiError(httpStatus.BAD_REQUEST, "Password is incorrect")
    }


    const accessToken = jwtHelper.generateToken({ email: user.email, role: user.role }, "abcd", "1h");

    const refreshToken = jwtHelper.generateToken({ email: user.email, role: user.role }, "abcdefgh", "90d");


    return {
        accessToken,
        refreshToken,
        needPasswordChanges: user.needPasswordChange
    }
}

export const AuthService = {
    login
}