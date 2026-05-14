import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { login } from "./actions";

export default async function Home() {
  const cookieStore = await cookies();
  const userEmail = cookieStore.get("user_email")?.value;

  // If already logged in, redirect to dashboard
  if (userEmail) {
    redirect("/dashboard");
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", padding: "1rem" }}>
      <div className="glass animate-fade-in" style={{ padding: "3rem", maxWidth: "400px", width: "100%", textAlign: "center" }}>
        <h1 className="title" style={{ marginBottom: "0.5rem" }}>Site Manager</h1>
        <p style={{ color: "#888", marginBottom: "2rem" }}>Log in to view or manage your websites.</p>
        
        <form action={login} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ textAlign: "left" }}>
            <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "600" }}>Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com" 
              required 
              className="input" 
            />
          </div>
          <button type="submit" className="btn" style={{ marginTop: "1rem" }}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
