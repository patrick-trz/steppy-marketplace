import { verifyToken } from "../auth/verifyToken";

export function authMiddleware({ req }: any) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace("Bearer ", "");

  if (!token) return { user: null };

  const user = verifyToken(token);
  return { user };
}
