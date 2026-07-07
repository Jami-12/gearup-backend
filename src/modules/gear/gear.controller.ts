import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/response";
import httpStatus from "http-status";
import { gearServices } from "./gear.service";
import { IPropertiesQuery, IUpdatePropertyInput } from "./gear.interface";

const createProperties = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const landlordId = req.user?.id as string;
    const payload = req.body;
    const result = await gearServices.createPropertiesIntoDB(
      landlordId,
      payload,
    );
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Propertie created successfully",
      data: { result },
    });
  },
);
const getAllPropertie = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const query = req.query;
    const result = await gearServices.getAllProperties(query as any);
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "All gear listings returned successfully",
      data: result,
    });
  },
);

const getMyProperties = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const landlordId = req.user?.id as string;
    const result = await gearServices.getMyProperties(landlordId);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Your gear listings returned successfully",
      data: result,
    });
  },
);

const updateProperty = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const landlordId = req.user?.id as string;
    const propertyId = req.params.id as string;
    const payload = req.body as IUpdatePropertyInput;

    const result = await gearServices.updatePropertyIntoDB(
      landlordId,
      propertyId,
      payload,
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Property updated successfully",
      data: { result },
    });
  },
);
const deleteProperty = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const landlordId = req.user?.id as string;
    const propertyId = req.params.id as string;

     await gearServices.deleteProperties(
      landlordId,
      propertyId,
    );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Property deleted successfully",
      data: null,
    });
  },
);

const getPropertyById = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const propertyId = req.params.id as string;

    const result = await gearServices.getPropertyById(propertyId);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Property retrieved successfully",
      data: { result },
    });
  },
);

export const gearController = {
  createProperties,
  getAllPropertie,
  getMyProperties,
  updateProperty,
  deleteProperty,
  getPropertyById,
};
