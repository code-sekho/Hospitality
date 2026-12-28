export const config = {
  MONGO_URI: process.env.MONGO_URI as string,
  PORT: process.env.PORT || 3000,
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET as string,
 REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET as string, 
 IMAGEKIT_PUBLIC_KEY: process.env.IMAGEKIT_PUBLIC_KEY as string ,
 IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY as string,
 IMAGEKIT_URL_ENDPOINT: process.env.IMAGEKIT_URL_ENDPOINT as string
};
