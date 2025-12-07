'use client';

import Link from 'next/link';
import PostForm from '@/components/PostForm';
import Header from '@/components/Header';

export default function CreatePostPage() {
  const handleSubmit = async (data: {
    title: string;
    content: string;
    author: string;
    excerpt: string;
    published: boolean;
  }) => {
    const response = await fetch('/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create post');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Create New Post</h1>
          </div>
          <PostForm onSubmit={handleSubmit} />
        </div>
      </main>
    </div>
  );
}
