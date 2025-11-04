import { type Request, type Response, type NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

export const checkUsernameAndEmail = async (req: Request, res: Response, next: NextFunction) => {
  const { username, emailAddress } = req.body;

  try {
    const existingUser = await client.user.findFirst({
      where: {
        OR: [{ username }, { emailAddress }]
      }
    });

    if (existingUser) {
      if (existingUser.username === username) {
        return res.status(400).json({ message: "Username already in use" });
      }
      if (existingUser.emailAddress === emailAddress) {
        return res.status(400).json({ message: "Email address already in use" });
      }
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error checking username or email" });
  }
};
