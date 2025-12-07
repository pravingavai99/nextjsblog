export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  excerpt: string;
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
}
