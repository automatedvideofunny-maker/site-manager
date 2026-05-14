import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "../actions";
import { getSites } from "../../lib/sites";
import Link from "next/link";
import AddSiteModal from "./AddSiteModal";
import DeleteButton from "./DeleteButton";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const userEmail = cookieStore.get("user_email")?.value;

  if (!userEmail) {
    redirect("/");
  }

  const isAdmin = userEmail === "automatedvideofunny@gmail.com";
  const sites = await getSites();

  return (
    <div className="container animate-fade-in">
      <header className="header" style={{ borderRadius: "12px", marginBottom: "2rem", background: "var(--card-bg)" }}>
        <div>
          <h1 className="title" style={{ margin: 0, fontSize: "1.5rem" }}>Site Manager Dashboard</h1>
          <p style={{ color: "var(--success)", fontSize: "0.85rem", fontWeight: "bold" }}>
            {isAdmin ? "Admin Access" : "View-Only Access"}
          </p>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span style={{ fontSize: "0.9rem", color: "#888" }}>{userEmail}</span>
          <form action={logout}>
            <button className="btn" style={{ padding: "0.5rem 1rem", background: "var(--error)", fontSize: "0.85rem" }}>
              Log Out
            </button>
          </form>
        </div>
      </header>

      <main>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", margin: 0 }}>Your Generated Websites</h2>
          {isAdmin && <AddSiteModal />}
        </div>
        {sites.length === 0 ? (
          <div className="glass" style={{ padding: "3rem", textAlign: "center", color: "#888" }}>
            <p>No websites found.</p>
            {isAdmin && <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>When I generate a website, it will appear here automatically.</p>}
          </div>
        ) : (
          <div className="grid">
            {sites.map((site) => (
              <div key={site.name} className="card glass">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <h3 className="card-title">{site.name}</h3>
                  {isAdmin && <span className="badge">Editable</span>}
                </div>
                
                {/* Site Preview */}
                <div style={{ 
                  width: "100%", 
                  height: "180px", 
                  background: "white", 
                  borderRadius: "8px", 
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  position: "relative"
                }}>
                  <iframe 
                    src={`/sites/${site.name}/index.html`}
                    style={{ 
                      width: "1280px", 
                      height: "800px", 
                      border: "none",
                      transform: "scale(0.23)",
                      transformOrigin: "0 0",
                      pointerEvents: "none"
                    }}
                    title={site.name}
                  />
                  <a 
                    href={`/sites/${site.name}/index.html`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, cursor: "pointer" }}
                  ></a>
                </div>

                <p className="card-desc">Last updated: {site.updatedAt.toLocaleDateString()}</p>
                <div className="card-actions" style={{ marginTop: "auto", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <a href={`/sites/${site.name}/index.html`} className="btn" style={{ flex: "1 1 100%", textAlign: "center", textDecoration: "none", background: "var(--foreground)", color: "var(--background)" }} target="_blank" rel="noopener noreferrer">
                    View Site
                  </a>
                  {isAdmin && (
                    <>
                      <button className="btn" style={{ flex: 1, opacity: 0.7, cursor: "not-allowed" }} title="To edit, ask me in the chat">
                        Edit
                      </button>
                      <DeleteButton siteName={site.name} />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
