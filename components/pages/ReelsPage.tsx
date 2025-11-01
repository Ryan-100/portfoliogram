import React, { useState } from 'react';
import { Reel, Page, Profile } from '../../types';

interface ReelCardProps {
  reel: Reel;
  profile: Profile;
  onReelClick: (reel: Reel) => void;
  onProfileClick: () => void;
}

const ReelCard: React.FC<ReelCardProps> = ({ reel, profile, onReelClick, onProfileClick }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(reel.likes);

    const handleLikeToggle = () => {
        setIsLiked(!isLiked);
        setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    };

    return (
        <div className="relative h-[calc(100vh-112px)] md:h-[calc(100vh-4rem)] w-full max-w-sm mx-auto rounded-lg overflow-hidden snap-start">
            <img src={reel.coverUrl} alt={reel.title} className="w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-4 text-white w-full">
                <div 
                    className="flex items-center gap-2 mb-2 cursor-pointer"
                    onClick={onProfileClick}
                >
                    <img src={profile.avatarUrl} alt={profile.username} className="w-8 h-8 rounded-full border-2 border-white"/>
                    <span className="font-semibold text-sm">{profile.username}</span>
                </div>
                <h3 className="font-bold text-lg">{reel.title}</h3>
                <p className="text-sm">{reel.views} views</p>
            </div>
            <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4 text-white z-10">
                <button onClick={handleLikeToggle} className="flex flex-col items-center transform transition-transform active:scale-125">
                    {isLiked ? (
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    )}
                    <span className="text-xs font-semibold">{likeCount.toLocaleString()}</span>
                </button>
                <button className="flex flex-col items-center" onClick={() => onReelClick(reel)}>
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-xs font-semibold">{reel.comments.length}</span>
                </button>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-white/50" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
            </div>
        </div>
    );
};


interface ReelsPageProps {
  reels: Reel[];
  profile: Profile;
  onReelClick: (reel: Reel) => void;
  setCurrentPage: (page: Page) => void;
}
export const ReelsPage: React.FC<ReelsPageProps> = ({ reels, profile, onReelClick, setCurrentPage }) => {
  if (!profile) return <div>Loading...</div>;

  return (
    <div className="h-[calc(100vh-112px)] md:h-[calc(100vh-4rem)] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar -my-8 -mx-4">
        <div className="flex flex-col items-center">
            {reels.map(reel => <ReelCard key={reel.id} reel={reel} profile={profile} onReelClick={onReelClick} onProfileClick={() => setCurrentPage(Page.Profile)} />)}
            <div className="h-[calc(100vh-112px)] md:h-[calc(100vh-4rem)] w-full max-w-sm mx-auto flex flex-col items-center justify-center snap-start text-center p-4">
                <div className="w-24 h-24 rounded-full border-2 border-light-text dark:border-dark-text flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-semibold">You're all caught up</h3>
                <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">You've seen all new reels.</p>
            </div>
        </div>
    </div>
  );
};