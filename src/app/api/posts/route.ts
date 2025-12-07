import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts, createPost } from '@/lib/posts';
import { Post } from '@/types/post';

export async function GET() {
  try {
    const posts = await getAllPosts();
    // Only return published posts for public API
    const publishedPosts = posts.filter(post => post.published);
    return NextResponse.json(publishedPosts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, author, excerpt, published } = body;

    if (!title || !content || !author) {
      return NextResponse.json({ error: 'Title, content, and author are required' }, { status: 400 });
    }

    const newPost = await createPost({
      title,
      content,
      author,
      excerpt: excerpt || content.slice(0, 150) + '...',
      published: published !== undefined ? published : false,
    });

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
