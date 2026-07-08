import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });
export default {
  port: process.env.PORT || 5000,
  database_url: process.env.DATABASE_URL,
  app_url: process.env.APP_URL,

  bcrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS || "10",
  jwt_access_secret: process.env.JWT_ACCESS_SECRET || "dev-access-secret",
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET || "dev-refresh-secret",
  jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN || process.env.jwtJWT_ACCESS_EXPIRES_IN || "3d",
  jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN || "7d",

  stripe_product_price_id: process.env.STRIPE_PRODUCT_PRICE_ID || "",
  stripe_secret_key: process.env.STRIPE_SECRET_KEY || "",
  stripe_webhook_secret: process.env.STRIPE_WEBHOOK_SECRET || "",
};
