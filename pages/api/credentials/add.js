import { connectDB } from "@/lib/db";
import Credential from "@/models/Credential";
import { encryptPassword } from "@/lib/crypto";
import { authMiddleware } from "@/lib/middleware";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ msg: "Method not allowed" });

  await connectDB();

  try {
    const user = authMiddleware(req);

    const { systemName, url, username, password, allowedUsers } = req.body;

    const encrypted = encryptPassword(password);

    const cred = await Credential.create({
      systemName,
      url,
      username,
      passwordEncrypted: encrypted,
      createdBy: user.id,
      allowedUsers: allowedUsers || []
    });

    res.status(201).json({ msg: "Credential saved", cred });
  } catch (err) {
    res.status(401).json({ msg: err.message });
  }
}
