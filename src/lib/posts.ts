import { promises as fs } from 'fs';
import path from 'path';
import { Post } from '@/types/post';

const postsFilePath = path.join(process.cwd(), 'data', 'posts.json');

export async function getAllPosts(): Promise<Post[]> {
  const fileContents = await fs.readFile(postsFilePath, 'utf8');
  const posts: Post[] = JSON.parse(fileContents);
  // Convert date strings back to Date objects
  return posts.map(post => ({
    ...post,
    createdAt: new Date(post.createdAt),
    updatedAt: new Date(post.updatedAt),
  }));
}

export async function getPostById(id: string): Promise<Post | null> {
  const posts = await getAllPosts();
  return posts.find(post => post.id === id) || null;
}

export async function createPost(postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<Post> {
  const posts = await getAllPosts();
  const newPost: Post = {
    ...postData,
    id: crypto.randomUUID(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  posts.push(newPost);
  await savePosts(posts);
  return newPost;
}

export async function updatePost(id: string, postData: Partial<Omit<Post, 'id' | 'createdAt'>>): Promise<Post | null> {
  const posts = await getAllPosts();
  const index = posts.findIndex(post => post.id === id);
  if (index === -1) return null;
  posts[index] = {
    ...posts[index],
    ...postData,
    updatedAt: new Date(),
  };
  await savePosts(posts);
  return posts[index];
}

export async function deletePost(id: string): Promise<boolean> {
  const posts = await getAllPosts();
  const filteredPosts = posts.filter(post => post.id !== id);
  if (filteredPosts.length === posts.length) return false;
  await savePosts(filteredPosts);
  return true;
}

async function savePosts(posts: Post[]): Promise<void> {
  const data = JSON.stringify(posts, null, 2);
  await fs.writeFile(postsFilePath, data, 'utf8');
}
