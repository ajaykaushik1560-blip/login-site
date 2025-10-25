import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function ProtectedPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome {session.user.email}</h1>
      <p>You are logged in successfully 🎉</p>
      <p>This page is visible only to logged-in users.</p>
    </div>
  );
}
