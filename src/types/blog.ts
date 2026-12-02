export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  readTime: string;
  content: string[];
  relatedSolutions: string[];
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}
