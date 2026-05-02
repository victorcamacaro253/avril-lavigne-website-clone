export interface NavItem {
  id: string;
  label: string;
  href: string;
  imgDefault: string;
  imgHover: string;
  isExternal?: boolean;
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  thumbnail: string;
  duration: string;
  publishedAt: string;
}

export interface Album {
  id: string;
  title: string;
  year: string;
  coverImage: string;
  spotifyEmbedUrl: string;
  storeUrl: string;
  description: string;
  bgColor?: string; // Para destacar álbumes especiales
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  iconDefault: string;
  iconHover: string;
}


export interface Photo {
  id: string;
  url: string;
  thumbnail: string;
  title: string;
  category: string;
  likes?: number;
  media_url?: string; // Para fotos que pueden tener un enlace a un video o página relacionada
}

export interface InstagramPost {
  id: string;
  media_url: string;
  permalink: string;
  caption: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  timestamp: string;
  like_count: number;
  comments_count: number;
  username: string;
  profile_picture: string;
}

export interface TourDate {
  id: string;
  date: string;
  venue: string;
  city: string;
  country: string;
  ticketUrl?: string;
  status: 'available' | 'sold_out' | 'canceled';
}