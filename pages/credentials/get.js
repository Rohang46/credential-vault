import { connectDB } from "@/lib/db";
import Credential from "@/models/Credential";
import { decryptPassword } from "@/lib/crypto";
import { authMiddleware } from "@/lib/middleware";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ msg: "Method not allowed" });

  await connectDB();

  try {
    const user = authMiddleware(req);

    const { systemName } = req.query;

    const cred = await Credential.findOne({ systemName });

    if (!cred) return res.status(404).json({ msg: "Credential not found" });

    const isAllowed =
      cred.createdBy.toString() === user.id ||
      cred.allowedUsers.includes(user.id);

    if (!isAllowed) return res.status(403).json({ msg: "Access denied" });

    res.status(200).json({
      systemName: cred.systemName,
      url: cred.url,
      username: cred.username,
      password: decryptPassword(cred.passwordEncrypted)
    });
  } catch (err) {
    res.status(401).json({ msg: err.message });
  }
}
