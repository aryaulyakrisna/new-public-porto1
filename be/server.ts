import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { body, validationResult } from "express-validator";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

const generateToken = () => {
  return jwt.sign({ to: "sending email" }, process.env.JWT_KEY as string, {});
};

const sendToken = async (req: any, res:any) => {
  res.status(200).json({
    message: "Token sent",
    token: generateToken()
  });
};

const sendEmail = async (req: any, res: any) => {
  try {
    const { name, email, body } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD,
      },
    });


    const mailOptions = {
      from: process.env.EMAIL,
      to: "aryaulyakrisna@gmail.com",
      subject: `Email from ${name}: ${email}`,
      html: `${body}`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({
      message: "Email sent",
    });
  } catch (err) {
    const error = err as Error;
    res.status(400).json({
      message: error.message,
    });
  }
};

const jwtValidator = (req: any, res: any, next: any) => {
  const JWT_KEY = process.env.JWT_KEY;

  const verifyToken = (token: string) => {
    try {
      return jwt.verify(token, JWT_KEY as string);
    } catch (err) {
      return null;
    }
  };

  const JWTToken =
    req.headers["authorization"] && req.headers["authorization"].split(" ")[1];

  if (!JWTToken) return res.status(401).json({ message: "No token provided" });

  const decoded = verifyToken(JWTToken);

  if (!decoded)
    return res.status(403).json({ message: "Invalid or expired token" });

  next();
};

const reqRules = [
  body("name").trim().notEmpty().withMessage("name is required"),
  body("body").trim().notEmpty().withMessage("body is required"),
  body("email")
    .trim()
    .notEmpty()
    .isEmail()
    .withMessage("a valid email is required"),
];

function reqValidator(req: any, res: any, next: any) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

app.use(cors());
app.use(express.json());

app.get("/token", sendToken);
app.post("/email", jwtValidator, reqRules, reqValidator, sendEmail);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port: ${PORT}`);
});
