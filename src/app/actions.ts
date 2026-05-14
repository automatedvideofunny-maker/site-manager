"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;

  if (!email || !email.includes("@")) {
    return { error: "Please enter a valid email." };
  }

  // Set the email in an HttpOnly cookie
  const cookieStore = await cookies();
  cookieStore.set("user_email", email, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });

  // Redirect to the dashboard
  redirect("/dashboard");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("user_email");
  redirect("/");
}

export async function createSite(formData: FormData) {
  const cookieStore = await cookies();
  const userEmail = cookieStore.get("user_email")?.value;

  if (userEmail !== "automatedvideofunny@gmail.com") {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  const content = formData.get("content") as string;

  if (!name || !content) {
    return { error: "Name and content are required." };
  }

  // Sanitize name for the URL
  const safeName = name.replace(/[^a-z0-9_-]/gi, '_').toLowerCase();

  const { error } = await supabase
    .from('sites')
    .insert([{ 
      name: safeName, 
      content: content, 
      user_email: userEmail,
      updated_at: new Date().toISOString()
    }]);

  if (error) {
    console.error("Supabase Error:", error);
    if (error.code === '23505') return { error: "A site with this name already exists." };
    return { error: error.message };
  }

  redirect("/dashboard");
}

export async function deleteSite(formData: FormData) {
  const cookieStore = await cookies();
  const userEmail = cookieStore.get("user_email")?.value;

  if (userEmail !== "automatedvideofunny@gmail.com") {
    throw new Error("Unauthorized");
  }

  const name = formData.get("name") as string;
  if (!name) return { error: "Name is required" };

  const { error } = await supabase
    .from('sites')
    .delete()
    .eq('name', name);

  if (error) {
    console.error("Supabase Error:", error);
    return { error: error.message };
  }

  redirect("/dashboard");
}
