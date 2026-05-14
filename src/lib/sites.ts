import { supabase } from './supabase';

export interface SiteInfo {
  name: string;
  path: string;
  updatedAt: Date;
  content?: string;
}

export async function getSites(): Promise<SiteInfo[]> {
  try {
    const { data, error } = await supabase
      .from('sites')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.error("Error fetching sites from Supabase:", error);
      return [];
    }

    return data.map(site => ({
      name: site.name,
      path: `/sites/${site.name}`,
      updatedAt: new Date(site.updated_at),
      content: site.content
    }));
  } catch (e) {
    console.error("Error in getSites:", e);
    return [];
  }
}
