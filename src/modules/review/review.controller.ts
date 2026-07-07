import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/response";
import { reviewService } from "./review.service";

const createReview = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id as string;
    const result = await reviewService.createReview(userId, req.body);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Review created successfully",
      data: { result },
    });
  },
);

const getReviewsByProperty = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const propertyId = Array.isArray(req.params.propertyId)
      ? req.params.propertyId[0]
      : req.params.propertyId;
    const result = await reviewService.getReviewsByProperty(propertyId ?? "");

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Reviews retrieved successfully",
      data: { result },
    });
  },
);

export const reviewController = {
  createReview,
  getReviewsByProperty,
};
