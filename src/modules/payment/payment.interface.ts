export interface ICreatePaymentInput {
  rentalRequestId: string;
  amount: number;
  method?: string;
  provider?: string;
  transactionId?: string;
  status?: string;
}
