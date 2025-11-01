import React, { useState, useMemo } from 'react';
import { Post, Tag } from '../../types';

interface ExplorePageProps {
  posts: Post[];
  allTags: Tag[];
  onPostClick: (post: Post) => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({ posts, allTags, onPostClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tagName: string) => {
    setSelectedTags(prev => 
      prev.includes(tagName) 
        ? prev.filter(t => t !== tagName) 
        : [...prev, tagName]
    );
  };

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            post.caption.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesTags = selectedTags.length === 0 || 
                          selectedTags.every(st => post.tags.some(pt => pt.name === st));
                          
      return matchesSearch && matchesTags;
    });
  }, [searchTerm, selectedTags, posts]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-light-border dark:bg-dark-border border-none rounded-lg px-4 py-2 focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent outline-none"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {allTags.map((tag: Tag) => (
          <button
            key={tag.name}
            onClick={() => toggleTag(tag.name)}
            className={`px-3 py-1 text-sm rounded-full transition-all duration-200 ${
              selectedTags.includes(tag.name)
                ? 'bg-light-accent dark:bg-dark-accent text-white'
                : 'bg-light-border dark:bg-dark-border hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-1">
        {filteredPosts.map((post: Post) => (
          <div key={post.id} className="relative aspect-square group cursor-pointer" onClick={() => onPostClick(post)}>
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-2 text-center">
                <span className="font-bold text-sm">{post.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};