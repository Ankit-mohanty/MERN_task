import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Github, FileText, Shield, Calendar, Edit2, Save } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { profileSchema } from '../validations/schemas.js';
import Badge from '../components/common/Badge.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';

const ProfilePage = () => {
  const { user, updateProfile, isUpdatingProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '', bio: user?.bio || '', githubUsername: user?.githubUsername || '' }
  });

  const onSubmit = (data) => {
    updateProfile(data);
    setIsEditing(false);
  };

  const handleCancel = () => { reset(); setIsEditing(false); };

  if (!user) return null;

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      {/* Profile header */}
      <div className="glass-card p-6">
        <div className="flex items-start gap-5">
          <div className="relative">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-2xl object-cover ring-2 ring-brand-500/30" />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-brand-600/30 flex items-center justify-center text-3xl font-bold text-brand-400 ring-2 ring-brand-500/30">
                {user.name?.[0]?.toUpperCase()}
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-dark-900" title="Active" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-dark-100">{user.name}</h2>
            <p className="text-dark-500 text-sm">{user.email}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant="primary" dot>{user.role}</Badge>
              <Badge variant={user.provider === 'google' ? 'blue' : 'default'}>{user.provider === 'google' ? 'Google OAuth' : 'Email/Password'}</Badge>
              {user.isVerified && <Badge variant="success">Verified</Badge>}
            </div>
          </div>
          <button onClick={() => setIsEditing(!isEditing)} className={isEditing ? 'btn-secondary' : 'btn-primary'}>
            {isEditing ? 'Cancel' : <><Edit2 size={14}/> Edit</>}
          </button>
        </div>
      </div>

      {/* Edit form */}
      {isEditing && (
        <div className="glass-card p-6 animate-slide-down">
          <h3 className="font-semibold text-dark-200 mb-4">Edit Profile</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-dark-400 mb-1.5">Full Name</label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
                <input {...register('name')} className="input-base pl-10" />
              </div>
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-dark-400 mb-1.5">Bio</label>
              <div className="relative">
                <FileText size={15} className="absolute left-3.5 top-3 text-dark-500" />
                <textarea {...register('bio')} rows={3} className="input-base pl-10 resize-none" placeholder="Tell us about yourself..." />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-dark-400 mb-1.5">GitHub Username</label>
              <div className="relative">
                <Github size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-500" />
                <input {...register('githubUsername')} className="input-base pl-10" placeholder="your-github-username" />
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={isUpdatingProfile} className="btn-primary flex-1 justify-center">
                {isUpdatingProfile ? <><LoadingSpinner size="sm"/>Saving...</> : <><Save size={14}/>Save Changes</>}
              </button>
              <button type="button" onClick={handleCancel} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h3 className="font-semibold text-dark-200 mb-4 flex items-center gap-2"><Shield size={16} className="text-brand-400"/>Account Info</h3>
          <dl className="space-y-3">
            <div className="flex justify-between text-sm">
              <dt className="text-dark-500">Email</dt>
              <dd className="text-dark-300 truncate ml-4">{user.email}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-dark-500">Role</dt>
              <dd className="text-dark-300 capitalize">{user.role}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-dark-500">Provider</dt>
              <dd className="text-dark-300 capitalize">{user.provider}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-dark-500">Status</dt>
              <dd className="text-emerald-400">Active</dd>
            </div>
          </dl>
        </div>
        <div className="glass-card p-5">
          <h3 className="font-semibold text-dark-200 mb-4 flex items-center gap-2"><Calendar size={16} className="text-purple-400"/>Activity</h3>
          <dl className="space-y-3">
            <div className="flex justify-between text-sm">
              <dt className="text-dark-500">Member since</dt>
              <dd className="text-dark-300">{new Date(user.createdAt).toLocaleDateString()}</dd>
            </div>
            {user.lastLogin && (
              <div className="flex justify-between text-sm">
                <dt className="text-dark-500">Last login</dt>
                <dd className="text-dark-300">{new Date(user.lastLogin).toLocaleDateString()}</dd>
              </div>
            )}
            {user.githubUsername && (
              <div className="flex justify-between text-sm">
                <dt className="text-dark-500">GitHub</dt>
                <a href={`https://github.com/${user.githubUsername}`} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-300">@{user.githubUsername}</a>
              </div>
            )}
            {user.bio && (
              <div className="text-sm">
                <dt className="text-dark-500 mb-1">Bio</dt>
                <dd className="text-dark-400 text-xs">{user.bio}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
