import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";

export default async function SitePage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;

  const { data: site, error } = await supabase
    .from('sites')
    .select('content')
    .eq('name', name)
    .single();

  if (error || !site) {
    notFound();
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: site.content }} />
  );
}
