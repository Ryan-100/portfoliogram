import React, { useState, useEffect } from 'react';
import { Post, Reel, Comment, Tag, Profile } from '../../types';

interface PostDetailModalProps {
  content: Post | Reel | null;
  onClose: () => void;
  profile: Profile | null;
}

// Type guard to check if content is a Post
function isPost(content: Post | Reel): content is Post {
  return (content as Post).caption !== undefined;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({ content, onClose, profile }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    if (content) {
      setComments(content.comments);
      setLikeCount(content.likes);
      setIsLiked(false); 
    }
  }, [content]);

  if (!content || !profile) return null;

  const handleLikeToggle = () => {
    // This would be an async call to update likes in the DB
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    // This would be an async call to add the comment to the DB
    const commentToAdd: Comment = {
      id: `c${Date.now()}`,
      username: 'guest_user',
      text: newComment,
      created_at: new Date().toISOString(),
    };
    setComments([...comments, commentToAdd]);
    setNewComment('');
  };

  const imageUrl = isPost(content) ? content.imageUrl : content.coverUrl;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`w-full md:w-1/2 bg-black flex items-center justify-center ${isPost(content) ? '' : 'md:w-auto md:flex-grow'}`}>
           <img src={imageUrl} alt={content.title} className={`object-contain h-full w-auto ${isPost(content) ? '' : 'md:h-auto md:w-full'}`} />
        </div>
        <div className="w-full md:w-1/2 flex flex-col">
          <div className="p-4 border-b border-light-border dark:border-dark-border flex items-center gap-3">
            <img src={profile.avatarUrl} alt={profile.username} className="w-8 h-8 rounded-full" />
            <span className="font-semibold">{profile.username}</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div>
              <span className="font-bold">{content.title}</span>
              {isPost(content) && ` - ${content.caption}`}
            </div>
            
            {isPost(content) && content.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {content.tags.map((tag: Tag) => (
                  <span key={tag.name} className={`text-xs text-white px-2 py-1 rounded-full ${tag.color}`}>
                    #{tag.name}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-3">
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-2 text-sm">
                   <img src={`https://i.pravatar.cc/24?u=${comment.username}`} alt={comment.username} className="w-6 h-6 rounded-full mt-0.5" />
                   <div>
                    <span className="font-semibold mr-1">{comment.username}</span>
                    <span>{comment.text}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-4 border-t border-light-border dark:border-dark-border">
            <div className="flex justify-between items-center mb-2">
              <div className="flex gap-4">
                <button onClick={handleLikeToggle} className="transform transition-transform active:scale-125">
                  {isLiked ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-red-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  )}
                </button>
              </div>
            </div>
            <p className="font-semibold text-sm mb-2">{likeCount.toLocaleString()} likes</p>
            <form onSubmit={handleAddComment} className="flex items-center">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="bg-transparent text-sm w-full outline-none"
              />
              <button
                type="submit"
                className="text-sm font-semibold text-light-accent dark:text-dark-accent disabled:opacity-50"
                disabled={!newComment.trim()}
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};