export interface Profile {
  id: string;
  name: string;
  username: string;
  title: string;
  avatarUrl: string;
  bio: string;
  stats: {
    posts: number;
    followers: string;
    following: number;
  };
  links: {
    email: string;
    github: string;
    linkedin: string;
    cv: string;
  };
  updated_at: string;
}

export interface Tag {
  name: string;
  color: string;
}

export interface Comment {
    id: string;
    username: string;
    text: string;
    created_at: string;
}

export interface Post {
  id: string;
  imageUrl: string;
  videoUrl?: string;
  title: string;
  caption: string;
  tags: Tag[];
  projectUrl: string;
  likes: number;
  comments: Comment[];
  isPinned?: boolean;
  created_at: string;
}

export interface Highlight {
  id: string;
  title: string;
  coverUrl: string;
  items: HighlightItem[];
  created_at: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  created_at: string;
}

export interface Reel {
  id: string;
  videoUrl: string;
  coverUrl: string;
  title: string;
  views: string;
  likes: number;
  comments: Comment[];
  created_at: string;
}

export enum Page {
  Home = 'Home',
  Explore = 'Explore',
  Reels = 'Reels',
  Profile = 'Profile',
  Admin = 'Admin',
}