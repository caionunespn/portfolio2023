import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ sent: false });
    }

    const { name, email, message } = req.body ?? {};
    const valid = [name, email, message].every((value) => typeof value === "string" && value.trim() && value.length <= 5000);
    if (!valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ sent: false });
    }

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: process.env.NODEMAILER_EMAIL,
            pass: process.env.NODEMAILER_PW,
        },
    });

    try {
        await transporter.sendMail({
            from: process.env.NODEMAILER_EMAIL,
            to: process.env.NODEMAILER_EMAIL,
            subject: `Mensagem de ${name}`,
            text: `${message}\n\nSent from: ${email}`,
        });
        return res.status(200).json({ sent: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ sent: false });
    }
}
