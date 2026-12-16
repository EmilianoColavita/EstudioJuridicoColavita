import { posts, type Post } from "@/content/publicaciones";

// Única puerta de entrada a los artículos. Si más adelante se suma un CMS, se cambia solo acá.
export async function getPosts(): Promise<Post[]> {
  return posts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}
