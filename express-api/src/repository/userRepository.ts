import prisma from "../lib/prisma";

export const findAllUsers = async () => {
    return await prisma.user.findMany();
};

export const findUserById = async (id: string) => {
    return await prisma.user.findUnique({
        where: { id },
    });
};

export const findUserByEmail = async (email: string) => {
    return await prisma.user.findUnique({
        where: { email },
    });
};

export const updateUser = async (id: string, data: { name?: string; image?: string; role?: string }) => {
    return await prisma.user.update({
        where: { id },
        data,
    });
};

export const deleteUser = async (id: string) => {
    return await prisma.user.delete({
        where: { id },
    });
};
