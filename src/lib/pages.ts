import { promises as fs } from 'fs';
import path from 'path';

interface Page {
  id: string;
  title: string;
  slug: string;
  content: any;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const pagesFilePath = path.join(process.cwd(), 'data', 'pages.json');

export async function getAllPages(): Promise<Page[]> {
  const fileContents = await fs.readFile(pagesFilePath, 'utf8');
  const pages: Page[] = JSON.parse(fileContents);
  return pages.map(page => ({
    ...page,
    createdAt: new Date(page.createdAt),
    updatedAt: new Date(page.updatedAt),
  }));
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const pages = await getAllPages();
  return pages.find(page => page.slug === slug) || null;
}

export async function updatePage(slug: string, content: any): Promise<Page | null> {
  const pages = await getAllPages();
  const index = pages.findIndex(page => page.slug === slug);
  if (index === -1) return null;

  pages[index] = {
    ...pages[index],
    content,
    updatedAt: new Date(),
  };

  await savePages(pages);
  return pages[index];
}

async function savePages(pages: Page[]): Promise<void> {
  const data = JSON.stringify(pages, null, 2);
  await fs.writeFile(pagesFilePath, data, 'utf8');
}
