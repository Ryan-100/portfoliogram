import React, { useState } from 'react';
import { Post, Tag, Comment, Highlight, Page, Profile } from '../../types';
import { HighlightModal } from '../common/HighlightModal';

const Stories: React.FC<{ highlights: Highlight[], onStoryClick: (highlight: Highlight) => void }> = ({ highlights, onStoryClick }) => (
    <div className="mb-8 border-b border-light-border dark:border-dark-border pb-4">
        <div className="flex items-center space-x-4 overflow-x-auto no-scrollbar">
            {highlights.map((highlight: Highlight) => (
                <div key={highlight.id} className="flex-shrink-0 text-center cursor-pointer group w-20" onClick={() => onStoryClick(highlight)}>
                    <div className="w-16 h-16 mx-auto rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500">
                        <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-0.5 rounded-full h-full">
                            <img src={highlight.coverUrl} alt={highlight.title} className="w-full h-full object-cover rounded-full" />
                        </div>
                    </div>
                    <p className="text-xs mt-2 truncate">{highlight.title}</p>
                </div>
            ))}
        </div>
    </div>
);

interface PostCardProps {
    post: Post;
    profile: Profile;
    onPostClick: (post: Post) => void;
    onProfileClick: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, profile, onPostClick, onProfileClick }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(post.likes);

    const handleLikeToggle = () => {
        // In a real app, this would be an async call to the backend
        setIsLiked(!isLiked);
        setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    };
    
    return (
        <article className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg border border-light-border dark:border-dark-border overflow-hidden">
            <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer" onClick={onProfileClick}>
                    <img src={profile.avatarUrl} alt={profile.username} className="w-8 h-8 rounded-full"/>
                    <span className="font-semibold">{profile.username}</span>
                </div>
                {post.isPinned && <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary flex items-center gap-1">📌 Pinned</span>}
            </div>
            <img src={post.imageUrl} alt={post.title} className="w-full object-cover" />
            <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                    <div className="flex gap-4">
                        <button onClick={handleLikeToggle} className="p-0 border-0 bg-transparent transform transition-transform active:scale-125">
                            {isLiked ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            )}
                        </button>
                    <button onClick={() => onPostClick(post)}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                    </button>
                    </div>
                    <a href={post.projectUrl} target="_blank" rel="noopener noreferrer" className="bg-light-accent text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity dark:bg-dark-accent">
                        View Project
                    </a>
                </div>
                <p className="font-semibold text-sm mb-2">{likeCount.toLocaleString()} likes</p>
                <p className="text-sm">
                    <span className="font-bold">{post.title}</span> - {post.caption}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {post.tags.map((tag: Tag) => (
                        <span key={tag.name} className={`text-xs text-white px-2 py-1 rounded-full ${tag.color}`}>
                            #{tag.name}
                        </span>
                    ))}
                </div>
                
                <div className="mt-3">
                    <button onClick={() => onPostClick(post)} className="text-sm text-left w-full text-light-text-secondary dark:text-dark-text-secondary cursor-pointer">
                        View all {post.comments.length} comments
                    </button>
                    <div className="mt-1 space-y-1">
                        {post.comments.slice(-2).map((comment) => (
                            <p key={comment.id} className="text-sm">
                                <span className="font-semibold mr-1">{comment.username}</span>
                                {comment.text}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    )
};


interface FeedPageProps {
  posts: Post[];
  highlights: Highlight[];
  profile: Profile;
  onPostClick: (post: Post) => void;
  setCurrentPage: (page: Page) => void;
}
export const FeedPage: React.FC<FeedPageProps> = ({ posts, highlights, profile, onPostClick, setCurrentPage }) => {
  const sortedPosts = [...posts].sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));
  const [selectedHighlight, setSelectedHighlight] = useState<Highlight | null>(null);

  const handleProfileClick = () => {
      setCurrentPage(Page.Profile);
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-lg mx-auto">
      <Stories highlights={highlights} onStoryClick={setSelectedHighlight} />
      <div className="space-y-8">
        {sortedPosts.map(post => <PostCard key={post.id} post={post} profile={profile} onPostClick={onPostClick} onProfileClick={handleProfileClick} />)}
      </div>
      <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full border-2 border-light-text dark:border-dark-text flex items-center justify-center mb-4 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-lg font-semibold">You're all caught up</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">You've seen all new posts.</p>
        </div>
      <HighlightModal highlight={selectedHighlight} onClose={() => setSelectedHighlight(null)} />
    </div>
  );
};