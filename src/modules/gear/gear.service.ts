import { prisma } from "../../lib/prisma";
import {
  ICreatePropertyInput,
  IPropertiesQuery,
  IUpdatePropertyInput,
} from "./gear.interface";

const createPropertiesIntoDB = async (
  landlordId: string,
  payload: ICreatePropertyInput,
) => {
  const newPropertie = await prisma.properties.create({
    data: {
      title: payload.title,
      description: payload.description,
      price: Number(payload.price),
      location: payload.location,
      availabilityStatus: payload.availabilityStatus,
      propertyType: payload.propertyType,
      amenities: payload.amenities,
      landlordId: landlordId,
      categoryId: payload.categoryId,
    },
  });
  return newPropertie;
};

const getAllProperties = async (query: IPropertiesQuery) => {
  const limit = query.limit ? Number(query.limit) : 10;
  const page = query.page ? Number(query.page) : 1;
  const skip = (page - 1) * limit;

  const whereConditions: any = {};

  if (query.searchTerm) {
    whereConditions.OR = [
      { propertyType: { contains: query.searchTerm, mode: "insensitive" } },
      { title: { contains: query.searchTerm, mode: "insensitive" } },
      { location: { contains: query.searchTerm, mode: "insensitive" } },
      { description: { contains: query.searchTerm, mode: "insensitive" } },
    ];
  }

  if (query.categoryId || query.category) {
    whereConditions.categoryId = query.categoryId ?? query.category;
  }

  if (query.priceMin || query.priceMax) {
    whereConditions.price = {};
    if (query.priceMin) whereConditions.price.gte = Number(query.priceMin);
    if (query.priceMax) whereConditions.price.lte = Number(query.priceMax);
  }

  if (query.availability || query.availabilityStatus) {
    whereConditions.availabilityStatus = query.availability ?? query.availabilityStatus;
  }

  if (query.brand) {
    whereConditions.propertyType = { contains: query.brand, mode: "insensitive" };
  }

  const totalProperties = await prisma.properties.count({
    where: whereConditions,
  });

  const properties = await prisma.properties.findMany({
    where: whereConditions,
    include: {
      category: true,
    },
    take: limit,
    skip: skip,
    orderBy: {
      createdAt: "desc",
    },
  });

  return {
    meta: {
      page: page,
      limit: limit,
      total: totalProperties,
      totalPages: Math.ceil(totalProperties / limit),
    },
    properties,
  };
};

const getMyProperties = async (landlordId: string) => {
  const properties = await prisma.properties.findMany({
    where: { landlordId },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return properties;
};

const updatePropertyIntoDB = async (
  landlordId: string,
  propertyId: string,
  payload: IUpdatePropertyInput,
) => {
  const existingProperty = await prisma.properties.findUnique({
    where: {
      id: propertyId,
      landlordId,
    },
  });

  if (!existingProperty) {
    throw new Error(
      "Property not found or you do not have permission to update it.",
    );
  }

  if (payload.price !== undefined) {
    payload.price = Number(payload.price);
  }
  const update = await prisma.properties.update({
    where: { id: propertyId },
    data: payload,
  });
  return update;
};

const deleteProperties = async (landlordId: string, propertyId: string) => {
  const existingProperty = await prisma.properties.findUnique({
    where: {
      id: propertyId,
      landlordId,
    },
  });

  if (!existingProperty) {
    throw new Error("Property not found!.");
  }

  const deletePropertie = await prisma.properties.delete({
    where: { id: propertyId },
  });
  return deletePropertie;
};

const getPropertyById = async (propertyId: string) => {
  const property = await prisma.properties.findUnique({
    where: { id: propertyId },
  });

  if (!property) {
    throw new Error("Property not found");
  }

  return property;
};

export const gearServices = {
  createPropertiesIntoDB,
  updatePropertyIntoDB,
  deleteProperties,
  getAllProperties,
  getMyProperties,
  getPropertyById,
};
