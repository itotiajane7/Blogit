import { type Request, type Response, type NextFunction } from "express";

export const checkDetails = (req: Request, res: Response, next: NextFunction) => {
  const { firstName, lastName, username, emailAddress, password } = req.body;

  if (!firstName) return res.status(400).json({ message: "First Name is required" });
  if (!lastName) return res.status(400).json({ message: "Last Name is required" });
  if (!username) return res.status(400).json({ message: "Username is required" });
  if (!emailAddress) return res.status(400).json({ message: "Email Address is required" });
  if (!password) return res.status(400).json({ message: "Password cannot be empty" });

  next();
};
