import { prisma } from "../../lib/prisma.js";

const getAllUser = async () => {
  const allUsers = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc", 
    },
    omit: {
      password: true,
    },
  });

  return allUsers;
};

const updateUserStatus = async (
  userId: string,
  status: "SUSPENDED" | "ACTIVE",
) => {
  const userExists = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!userExists) {
    throw new Error("User not found.");
  }

  if (userExists.activeStatus === status) {
    throw new Error(`User is already ${status.toLowerCase()}`);
  }

  const updatedStatus = await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      activeStatus: status,
    },
    omit: {
      password: true,
    },
  });

  return updatedStatus;
};

export const adminService = {
  getAllUser,
  updateUserStatus,
};
