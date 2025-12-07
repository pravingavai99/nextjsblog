Blog & News Website 

Modern blog and news website built with Next.js 16, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16.0.7-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-cyan)

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/newsblog.git
   cd newsblog
   ```
   npm install
   npm run dev

Project Structure

```
newsblog/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # Admin dashboard
│   │   ├── api/               # API routes
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   └── posts/             # Blog post pages
│   ├── components/            # Reusable components
│   │   ├── Header.tsx         # Navigation header
│   │   ├── PostCard.tsx       # Blog post preview
│   │   ├── PostForm.tsx       # Post creation/editing
│   │   └── VisualEditor.tsx   # Visual page editor
│   ├── lib/                   # Utility functions
│   │   ├── posts.ts           # Post management
│   │   └── pages.ts           # Page management
│   └── types/                 # TypeScript definitions
├── data/                      # JSON data storage
│   ├── posts.json             # Blog posts data
│   └── pages.json             # Static pages data
├── public/                    # Static assets
└── package.json               # Dependencies
```

Development

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

Key Technologies

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Icons**: Heroicons (SVG)
- **Data Storage**: JSON files (easily upgradeable to database)

API Routes

- `GET/POST /api/posts` - Blog post CRUD operations
- `GET/PUT /api/posts/[id]` - Individual post management
- `GET /api/pages` - Get all pages
- `GET/PUT /api/pages/[slug]` - Page content 

Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

 License

This project is open source and available under the [MIT License](LICENSE).

Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Heroicons](https://heroicons.com)
- Fonts from [Google Fonts](https://fonts.google.com)
