import React, { useState } from 'react';
import { Profile, Post, Reel, Highlight } from '../../types';
import { HighlightModal } from '../common/HighlightModal';

const ProfileHeader: React.FC<{ profile: Profile }> = ({ profile }) => (
  <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-12 mb-8">
    <img src={profile.avatarUrl} alt="Profile" className="w-24 h-24 md:w-36 md:h-36 rounded-full border-4 border-light-border dark:border-dark-border" />
    <div className="flex-1 text-center md:text-left">
      <h2 className="text-2xl font-light mb-2">{profile.username}</h2>
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
        <button className="bg-light-border dark:bg-dark-border px-4 py-1.5 rounded-md font-semibold text-sm">Contact Me</button>
        <a href={profile.links.cv} download className="bg-light-border dark:bg-dark-border px-4 py-1.5 rounded-md font-semibold text-sm">Download CV</a>
         <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="bg-light-accent dark:bg-dark-accent text-white px-4 py-1.5 rounded-md font-semibold text-sm hover:opacity-90">Follow</a>
      </div>
      <div className="hidden md:flex gap-8 mb-4">
        <div><span className="font-semibold">{profile.stats.posts}</span> posts</div>
        <div><span className="font-semibold">{profile.stats.followers}</span> visitors</div>
        <div><span className="font-semibold">{profile.stats.following}</span> following</div>
      </div>
      <h1 className="font-semibold">{profile.name}</h1>
      <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">{profile.title}</p>
      <p className="text-sm mt-2">{profile.bio}</p>
    </div>
  </div>
);

const Highlights: React.FC<{ highlights: Highlight[], onHighlightClick: (highlight: Highlight) => void }> = ({ highlights, onHighlightClick }) => (
  <div className="flex gap-4 overflow-x-auto pb-4 mb-8">
    {highlights.map(highlight => (
      <div key={highlight.id} className="flex-shrink-0 text-center cursor-pointer group" onClick={() => onHighlightClick(highlight)}>
        <div className="w-16 h-16 rounded-full overflow-hidden p-0.5 border-2 border-light-border dark:border-dark-border group-hover:border-light-accent dark:group-hover:border-dark-accent transition-colors">
          <img src={highlight.coverUrl} alt={highlight.title} className="w-full h-full object-cover rounded-full" />
        </div>
        <p className="text-xs mt-1 font-medium">{highlight.title}</p>
      </div>
    ))}
  </div>
);

enum ProfileTab {
  Posts = 'POSTS',
  Reels = 'REELS'
}

interface ProfileGridProps {
  posts: Post[];
  reels: Reel[];
  onPostClick: (post: Post) => void;
  onReelClick: (reel: Reel) => void;
}

const ProfileGrid: React.FC<ProfileGridProps> = ({ posts, reels, onPostClick, onReelClick }) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>(ProfileTab.Posts);

  const renderGrid = () => {
    switch (activeTab) {
        case ProfileTab.Posts:
            return posts.map((post: Post) => (
                <div key={post.id} className="relative aspect-square group cursor-pointer" onClick={() => onPostClick(post)}>
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover"/>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                        <span>{post.title}</span>
                    </div>
                </div>
            ));
        case ProfileTab.Reels:
            return reels.map((reel: Reel) => (
                 <div key={reel.id} className="relative aspect-[9/16] group cursor-pointer" onClick={() => onReelClick(reel)}>
                    <img src={reel.coverUrl} alt={reel.title} className="w-full h-full object-cover"/>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                        <span>{reel.title}</span>
                    </div>
                </div>
            ));
        default:
            return null;
    }
  };
  
  const gridClass = activeTab === ProfileTab.Posts ? "grid-cols-3 gap-1" : "grid-cols-4 gap-1";

  return (
    <>
      <div className="border-t border-light-border dark:border-dark-border flex justify-center">
        <button 
          onClick={() => setActiveTab(ProfileTab.Posts)}
          className={`px-4 py-2 text-sm font-semibold tracking-widest -mt-px ${activeTab === ProfileTab.Posts ? 'border-t border-light-text dark:border-dark-text' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}>
            {ProfileTab.Posts}
        </button>
        <button 
          onClick={() => setActiveTab(ProfileTab.Reels)}
          className={`px-4 py-2 text-sm font-semibold tracking-widest -mt-px ${activeTab === ProfileTab.Reels ? 'border-t border-light-text dark:border-dark-text' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}>
            {ProfileTab.Reels}
        </button>
      </div>
      <div className={`grid ${gridClass}`}>
        {renderGrid()}
      </div>
    </>
  );
};


interface ProfilePageProps {
  profile: Profile;
  posts: Post[];
  reels: Reel[];
  highlights: Highlight[];
  onPostClick: (post: Post) => void;
  onReelClick: (reel: Reel) => void;
}
export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, posts, reels, highlights, onPostClick, onReelClick }) => {
  const [selectedHighlight, setSelectedHighlight] = useState<Highlight | null>(null);
  
  if (!profile) return <div>Loading...</div>

  return (
    <div>
      <ProfileHeader profile={profile} />
      <Highlights highlights={highlights} onHighlightClick={setSelectedHighlight} />
      <ProfileGrid posts={posts} reels={reels} onPostClick={onPostClick} onReelClick={onReelClick} />
      <HighlightModal highlight={selectedHighlight} onClose={() => setSelectedHighlight(null)} />
    </div>
  );
};