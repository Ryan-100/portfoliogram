import React, { useState, useEffect } from 'react';
import { Page, Post, Reel, Profile, Highlight, Tag } from './types';
import { MainLayout } from './components/layout/MainLayout';
import { Header } from './components/layout/Header';
import { FeedPage } from './components/pages/FeedPage';
import { ExplorePage } from './components/pages/ExplorePage';
import { ReelsPage } from './components/pages/ReelsPage';
import { ProfilePage } from './components/pages/ProfilePage';
import { AdminPage } from './components/pages/AdminPage';
import { ContactModal } from './components/common/ContactModal';
import { PostDetailModal } from './components/common/PostDetailModal';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { Session } from '@supabase/supabase-js';

const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isContactModalOpen, setContactModalOpen] = useState(false);
  const [viewingPost, setViewingPost] = useState<Post | Reel | null>(null);

  // App Data State
  const [profile, setProfile] = useState<Profile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [reels, setReels] = useState<Reel[]>([]);
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Theme setup
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
      setIsDarkMode(true);
    }

    // Auth setup
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    
    if (isSupabaseConfigured) {
        fetchData();
    } else {
        setError("Supabase not configured. Please add your Supabase URL and Anon Key to lib/supabase.ts to connect to the backend.");
        setLoading(false);
    }

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async () => {
    try {
        setLoading(true);
        setError(null);
        // In a real app, you would fetch these concurrently with Promise.all
        const { data: profileData, error: profileError } = await supabase.from('profiles').select('*').single();
        if (profileError) throw profileError;

        const { data: postsData, error: postsError } = await supabase.from('posts').select('*, comments(*)').order('created_at', { ascending: false });
        if (postsError) throw postsError;
        
        const { data: reelsData, error: reelsError } = await supabase.from('reels').select('*, comments(*)').order('created_at', { ascending: false });
        if(reelsError) throw reelsError;

        const { data: highlightsData, error: highlightsError } = await supabase.from('highlights').select('*, items:highlight_items(*)');
        if (highlightsError) throw highlightsError;
        
        // Mocking tags for now as they are static
        const tags = {
          react: { name: 'React', color: 'bg-sky-500' },
          nextjs: { name: 'Next.js', color: 'bg-black' },
          ai: { name: 'AI/ML', color: 'bg-purple-500' },
        };

        // Sanitize profile data to prevent crashes on null JSONB columns
        if (profileData) {
            profileData.links = profileData.links || { email: '', github: '', linkedin: '', cv: '' };
            profileData.stats = profileData.stats || { posts: 0, followers: '0', following: 0 };
        }

        setProfile(profileData);
        setPosts(
            postsData?.map((p) => ({
                ...p,
                comments: p.comments || [],
                tags: [tags.react, tags.nextjs],
            })) || []
        );
        setReels(reelsData?.map(r => ({ ...r, comments: r.comments || [] })) || []);
        setHighlights(highlightsData?.map(h => ({ ...h, items: h.items || [] })) || []);
        setAllTags(Object.values(tags));
    } catch (e: any) {
        console.error("Error fetching data:", e);
        setError(`Failed to fetch data from Supabase. Make sure your credentials are correct and the database is set up. Error: ${e.message}`);
    } finally {
        setLoading(false);
    }
  };


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const handlePostClick = (post: Post | Reel) => setViewingPost(post);

  const renderCurrentPage = () => {
    if (loading) {
        return <div className="text-center p-12">Loading content...</div>;
    }

    if (currentPage === Page.Admin) {
      return <AdminPage session={session} />;
    }
    
    // Ensure data is loaded before rendering pages
    if (!profile) return <div className="text-center p-12">Could not load profile. Check console for errors.</div>;


    switch (currentPage) {
      case Page.Home:
        return <FeedPage posts={posts} highlights={highlights} profile={profile} onPostClick={handlePostClick} setCurrentPage={setCurrentPage} />;
      case Page.Explore:
        return <ExplorePage posts={posts} allTags={allTags} onPostClick={handlePostClick} />;
      case Page.Reels:
        return <ReelsPage reels={reels} profile={profile} onReelClick={handlePostClick} setCurrentPage={setCurrentPage} />;
      case Page.Profile:
        return <ProfilePage profile={profile} posts={posts} reels={reels} highlights={highlights} onPostClick={handlePostClick} onReelClick={handlePostClick} />;
      default:
        return <FeedPage posts={posts} highlights={highlights} profile={profile} onPostClick={handlePostClick} setCurrentPage={setCurrentPage} />;
    }
  };
  
  const showMainLayout = currentPage !== Page.Admin;

  if (error) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 dark:bg-red-900/10 text-red-800 dark:text-red-200 p-4">
            <div className="text-center bg-light-bg-secondary dark:bg-dark-bg-secondary p-8 rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold mb-2">Application Error</h1>
                <p className="max-w-md">{error}</p>
                <p className="mt-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">Please check the developer console for more technical details.</p>
            </div>
        </div>
    );
  }

  return (
    <>
        <ContactModal isOpen={isContactModalOpen} onClose={() => setContactModalOpen(false)} />
        <PostDetailModal content={viewingPost} onClose={() => setViewingPost(null)} profile={profile} />
        
        {showMainLayout ? (
          <>
            <Header 
                isDarkMode={isDarkMode} 
                toggleTheme={toggleTheme}
                onMessageClick={() => setContactModalOpen(true)}
            />
            <MainLayout 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
                isDarkMode={isDarkMode} 
                toggleTheme={toggleTheme}
                onMessageClick={() => setContactModalOpen(true)}
                profile={profile}
            >
                {renderCurrentPage()}
            </MainLayout>
          </>
        ) : (
          renderCurrentPage()
        )}
    </>
  );
};

export default App;