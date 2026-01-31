import nodemailer from "nodemailer";
import fs from "fs";
import { join } from "path";
import { Router } from "express";
const router = Router();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "frontendruslan@gmail.com",
    pass: "fymb etmw gxnm pspw",
  },
});

router.post("/api/send", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  await transporter.sendMail({
    from: "'Mers Company' <frontendruslan@gmail.com>",
    to: email,
    subject: "Tasdiqlash kodi",
    html: `<p>Bu kodni hech kimga bermang</p> <h2>${otp}</h2>`,
  });

  const otpPath = join(process.cwd(), "src", "database", "otp.json");
  let otps = [];
  try {
    const data = fs.readFileSync(otpPath, "utf-8");
    otps = data ? JSON.parse(data) : [];
  } catch (e) {
    otps = [];
  }

  let newOtp = {
    otp,
    email,
    expire: new Date().getTime() + 120000 * 5,
  };
  otps.push(newOtp);
  fs.writeFileSync(
    join(process.cwd(), "src", "database", "otp.json"),
    JSON.stringify(otps, null, 4),
  );

  return res.status(200).json({
    status: 200,
    message: "Kod yuborildi",
  });
});

router.post("/api/verify", async (req, res) => {
  const { email, otp } = req.body;

  const otpPath = join(process.cwd(), "src", "database", "otp.json");
  let otps = [];
  try {
    const data = fs.readFileSync(otpPath, "utf-8");
    otps = data ? JSON.parse(data) : [];
  } catch (e) {
    otps = [];
  }

  const foundOtpIndex = otps.findIndex(
    (item) => item.email === email && item.otp == otp,
  );

  if (foundOtpIndex === -1) {
    return res.status(400).json({
      status: 400,
      message: "Kod xato",
    });
  }

  const foundOtp = otps[foundOtpIndex];
  if (new Date().getTime() > foundOtp.expire) {
    otps.splice(foundOtpIndex, 1);
    fs.writeFileSync(
      join(process.cwd(), "src", "database", "otp.json"),
      JSON.stringify(otps, null, 4),
    );
    return res.status(400).json({
      status: 400,
      message: "Kodning vaqti tugagan",
    });
  }

  otps.splice(foundOtpIndex, 1);
  fs.writeFileSync(
    join(process.cwd(), "src", "database", "otp.json"),
    JSON.stringify(otps, null, 4),
  );

  return res.status(200).json({
    status: 200,
    message: "Kod tasdiqlandi",
  });
});

export default router;
