import { prisma } from "../../lib/prisma";
import { ICreatePaymentInput } from "./payment.interface";

const paymentClient = prisma as any;
const paymentModel = paymentClient.payment;

const createPayment = async (payload: ICreatePaymentInput) => {
  const payment = await paymentModel.create({
    data: {
      rentalRequestId: payload.rentalRequestId,
      amount: Number(payload.amount),
      method: payload.method ?? "CASH",
      provider: payload.provider ?? "NONE",
      transactionId: payload.transactionId,
      status: payload.status ?? "PENDING",
    },
  });

  return payment;
};

const getPaymentsByUser = async (userId: string) => {
  return paymentModel.findMany({
    where: {
      rentalRequest: {
        tenantId: userId,
      },
    },
    include: {
      rentalRequest: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const paymentService = {
  createPayment,
  getPaymentsByUser,
};
