import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '../../lib/supabase';
import { Profile } from '../../types';

const profileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  username: z.string().min(1, 'Username is required'),
  title: z.string().min(1, 'Title is required'),
  bio: z.string().min(1, 'Bio is required'),
  avatarUrl: z.string().url('Must be a valid URL'),
  links: z.object({
    email: z.string().email(),
    github: z.string().url(),
    linkedin: z.string().url(),
    cv: z.string().url(),
  }),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export const ProfileManager: React.FC = () => {
    const [profileId, setProfileId] = useState<string | null>(null);
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
    });

    useEffect(() => {
        const fetchProfile = async () => {
            const { data, error } = await supabase.from('profiles').select('*').single();
            if (data) {
                reset(data); // Populate form with fetched data
                setProfileId(data.id);
            }
            if(error) console.error('Error fetching profile:', error);
        };
        fetchProfile();
    }, [reset]);

    const onSubmit = async (formData: ProfileFormData) => {
        if (!profileId) {
            alert('Error: Profile ID not found. Cannot update.');
            return;
        }

        const { error } = await supabase
            .from('profiles')
            .update(formData)
            .eq('id', profileId);

        if (error) {
            alert('Error updating profile: ' + error.message);
        } else {
            alert('Profile updated successfully!');
        }
    };
    
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Manage Profile</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Basic Info */}
                <div>
                    <label className="block font-medium">Name</label>
                    <input {...register('name')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>
                 <div>
                    <label className="block font-medium">Username</label>
                    <input {...register('username')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
                </div>
                <div>
                    <label className="block font-medium">Title</label>
                    <input {...register('title')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
                </div>
                <div>
                    <label className="block font-medium">Bio</label>
                    <textarea {...register('bio')} rows={4} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.bio && <p className="text-red-500 text-sm">{errors.bio.message}</p>}
                </div>
                 <div>
                    <label className="block font-medium">Avatar URL</label>
                    <input {...register('avatarUrl')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.avatarUrl && <p className="text-red-500 text-sm">{errors.avatarUrl.message}</p>}
                </div>

                {/* Links */}
                <h3 className="text-xl font-semibold pt-4">Links</h3>
                 <div>
                    <label className="block font-medium">Email</label>
                    <input {...register('links.email')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.links?.email && <p className="text-red-500 text-sm">{errors.links.email.message}</p>}
                </div>
                <div>
                    <label className="block font-medium">GitHub URL</label>
                    <input {...register('links.github')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.links?.github && <p className="text-red-500 text-sm">{errors.links.github.message}</p>}
                </div>
                 <div>
                    <label className="block font-medium">LinkedIn URL</label>
                    <input {...register('links.linkedin')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.links?.linkedin && <p className="text-red-500 text-sm">{errors.links.linkedin.message}</p>}
                </div>
                 <div>
                    <label className="block font-medium">CV URL</label>
                    <input {...register('links.cv')} className="w-full p-2 bg-light-border dark:bg-dark-border rounded-md" />
                    {errors.links?.cv && <p className="text-red-500 text-sm">{errors.links.cv.message}</p>}
                </div>
                
                <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-light-accent dark:bg-dark-accent text-white font-bold rounded-md hover:opacity-90 disabled:opacity-50">
                    {isSubmitting ? 'Saving...' : 'Save Profile'}
                </button>
            </form>
        </div>
    );
};