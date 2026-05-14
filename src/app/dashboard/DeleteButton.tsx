"use client";

import { deleteSite } from "../actions";

export default function DeleteButton({ siteName }: { siteName: string }) {
  async function handleDelete(formData: FormData) {
    const result = await deleteSite(formData);
    if (result?.error) {
      alert(result.error);
    }
  }

  return (
    <form action={handleDelete} style={{ flex: 1 }}>
      <input type="hidden" name="name" value={siteName} />
      <button 
        type="submit"
        className="btn" 
        style={{ width: "100%", background: "var(--error)", padding: "0.75rem" }}
        onClick={(e) => {
          if (!confirm(`Are you sure you want to delete ${siteName}?`)) {
            e.preventDefault();
          }
        }}
      >
        Delete
      </button>
    </form>
  );
}
