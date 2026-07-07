import { prisma } from "../../lib/prisma";
import { ICreateReviewInput } from "./review.interface";

const createReview = async (userId: string, payload: ICreateReviewInput) => {
  const property = await prisma.properties.findUnique({
    where: { id: payload.propertyId },
  });

  if (!property) {
    throw new Error("Gear not found");
  }

  const review = await prisma.review.create({
    data: {
      rating: Number(payload.rating),
      comment: payload.comment,
      propertyId: payload.propertyId,
      userId,
    },
  });

  return review;
};

const getReviewsByProperty = async (propertyId: string) => {
  return prisma.review.findMany({
    where: { propertyId },
    orderBy: { createdAt: "desc" },
  });
};

export const reviewService = {
  createReview,
  getReviewsByProperty,
};
