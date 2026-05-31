export interface UserProfile {
  displayName: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  coverUrl: string;
  followers: string;
  following: string;
  postsCount: string;
  isVerified: boolean;
  jobTitle: string;
  location: string;
  likesCount: string;
  subscribersUrl: string;
  subscribersCount: string;
  linktreeLinks: Array<{ id: string; label: string; url: string; clickCount: number }>;
  themeColor: string;
}

export interface StoryHighlight {
  id: string;
  title: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
}

export interface PostItem {
  id: string;
  caption: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  likes: string;
  commentsCount: string;
  date: string;
}

export type PlatformType = string;

export interface SocialPlatform {
  id: PlatformType;
  name: string;
  icon: string;
  brandColor: string;
  textColor: string;
  description: string;
  category?: string;
}
