// src/components/sections/PhotosSection.tsx

import { useState, useEffect } from 'react';

interface InstagramPost {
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

interface PhotosSectionProps {
  titleImage: string;
  posts: InstagramPost[];  // Cambié 'photos' a 'posts' para que sea más Instagram
}

// Formatear fecha relativa (6 mo. ago, 2 days ago, etc)
const formatRelativeDate = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
  return `${Math.floor(diffInDays / 365)} years ago`;
};

// Formatear números (115567 -> 116K)
const formatNumber = (num: number): string => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
  return num.toString();
};

export const PhotosSection = ({ titleImage, posts }: PhotosSectionProps) => {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredPostId, setHoveredPostId] = useState<string | null>(null);

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 8, posts.length));
      setIsLoading(false);
    }, 500);
  };

  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <section id="photos" className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        {/* Título animado */}
        <div className="flex justify-center mb-12 animate-fadeIn">
          <img src={titleImage} alt="Photos" className="w-80 md:w-auto" />
        </div>

        {/* Grid estilo Instagram - igual que Flockler */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visiblePosts.map((post, index) => (
            <div
              key={post.id}
              className="group bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer animate-fadeIn border border-gray-200"
              style={{ animationDelay: `${(index % 12) * 50}ms` }}
              onMouseEnter={() => setHoveredPostId(post.id)}
              onMouseLeave={() => setHoveredPostId(null)}
              onClick={() => setSelectedPost(post)}
            >
              {/* Cabecera del post - Perfil */}
              <div className="p-3 flex items-center gap-2 border-b border-gray-100">
                <img
                  src={post.profile_picture}
                  alt={post.username}
                  className="w-8 h-8 rounded-full"
                />
                <div className="flex-1">
                  <span className="text-gray-900 text-sm font-semibold">{post.username}</span>
                </div>
                {/* Ícono de Instagram */}
                {/* Este es el ícono con gradiente que usan en el original - va en la cabecera */}
                <figure className="flockler-wall_v2-item__context post__context__instagram">
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="flockler-wall_v2-item__context__source"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 60 60"
                      className="w-5 h-5"
                    >
                      <defs>
                        <radialGradient id={`instagram-gradient-${post.id}`} cx="30%" cy="107%" r="150%">
                          <stop offset="0" stopColor="#fdf497" />
                          <stop offset="0.05" stopColor="#fdf497" />
                          <stop offset="0.45" stopColor="#fd5949" />
                          <stop offset="0.6" stopColor="#d6249f" />
                          <stop offset="0.9" stopColor="#285aeb" />
                        </radialGradient>
                      </defs>
                      <path
                        fill={`url(#instagram-gradient-${post.id})`}
                        fillRule="evenodd"
                        d="M39.9 6.1c2.5.2 4.3.6 5.8 1.2 1.6.6 2.9 1.4 4.3 2.7 1.3 1.4 2.1 2.7 2.7 4.3.6 1.5 1 3.3 1.2 5.8.1 2.6.1 3.4.1 9.9s0 7.3-.1 9.9c-.2 2.5-.6 4.3-1.2 5.8-.6 1.6-1.4 2.9-2.7 4.3-1.4 1.3-2.7 2.1-4.3 2.7-1.5.6-3.3 1-5.8 1.2-2.6.1-3.4.1-9.9.1s-7.3 0-9.9-.1c-2.5-.2-4.3-.6-5.8-1.2-1.6-.6-2.9-1.4-4.3-2.7-1.3-1.4-2.1-2.7-2.7-4.3-.6-1.5-1-3.3-1.2-5.8C6 37.3 6 36.5 6 30s0-7.3.1-9.9c.2-2.5.6-4.3 1.2-5.8.6-1.6 1.4-2.9 2.7-4.3 1.4-1.3 2.7-2.1 4.3-2.7 1.5-.6 3.3-1 5.8-1.2C22.7 6 23.5 6 30 6s7.3 0 9.9.1zm-19.6 4.4c-2.3.1-3.6.5-4.5.8-1.1.4-1.9.9-2.7 1.8-.9.8-1.4 1.6-1.8 2.7-.3.9-.7 2.2-.8 4.5-.2 2.5-.2 3.3-.2 9.7 0 6.4 0 7.2.2 9.7.1 2.3.5 3.6.8 4.5.4 1.1.9 1.9 1.8 2.7.8.9 1.6 1.4 2.7 1.8.9.3 2.2.7 4.5.8 2.5.2 3.3.2 9.7.2 6.4 0 7.2 0 9.7-.2 2.3-.1 3.6-.5 4.5-.8 1.1-.4 1.9-.9 2.7-1.8.9-.8 1.4-1.6 1.8-2.7.3-.9.7-2.2.8-4.5.2-2.5.2-3.3.2-9.7 0-6.4 0-7.2-.2-9.7-.1-2.3-.5-3.6-.8-4.5-.4-1.1-.9-1.9-1.8-2.7-.8-.9-1.6-1.4-2.7-1.8-.9-.3-2.2-.7-4.5-.8-2.5-.2-3.3-.2-9.7-.2-6.4 0-7.2 0-9.7.2zm22 19.5c0 6.8-5.5 12.3-12.3 12.3-6.8 0-12.3-5.5-12.3-12.3 0-6.8 5.5-12.3 12.3-12.3 6.8 0 12.3 5.5 12.3 12.3zM38 30c0-4.4-3.6-8-8-8s-8 3.6-8 8 3.6 8 8 8 8-3.6 8-8zm7.7-12.8c0 1.6-1.3 2.9-2.9 2.9-1.6 0-2.9-1.3-2.9-2.9 0-1.6 1.3-2.9 2.9-2.9 1.6 0 2.9 1.3 2.9 2.9z"
                      />
                    </svg>
                  </a>
                </figure>
              </div>

              {/* Media (imagen o video) */}
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                  src={post.media_url}
                  alt="Instagram post"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Ícono de video si es reel */}
                {post.media_type === 'VIDEO' && (
                  <div className="absolute top-2 right-2 bg-white/80 rounded-full p-1.5">
                    <svg className="w-4 h-4 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-1.5 shadow-md">
                  <svg className="w-4 h-4 text-gray-900" viewBox="0 0 60 60" fill="currentColor">
                    <g>
                      <path d="M28.847 17.148a3.937 3.937 0 1 1-5.569 5.568 3.937 3.937 0 0 1 5.569-5.568m9.756 7.095A1.797 1.797 0 0 0 37 23.276a1.762 1.762 0 0 0-1.561 1.026l-2.727 6.01a.436.436 0 0 1-.738.092l-1.435-1.792a1.75 1.75 0 0 0-2.8.088l-5.456 7.793A.875.875 0 0 0 23 37.875h21a.875.875 0 0 0 .782-1.265z"></path>
                      <path d="M47.5 9H18.625a3.5 3.5 0 0 0-3.5 3.5v28.875a3.5 3.5 0 0 0 3.5 3.5H47.5a3.5 3.5 0 0 0 3.5-3.5V12.5A3.5 3.5 0 0 0 47.5 9zm-.254 32.12a.875.875 0 0 1-.62.255H19.5a.875.875 0 0 1-.875-.875V13.375c0-.483.392-.875.875-.875h27.125c.483 0 .875.392.875.875V40.5c0 .23-.092.45-.254.614z"></path>
                      <path d="M43.125 47.5h-29.75a.875.875 0 0 1-.875-.875v-29.75a1.75 1.75 0 1 0-3.5 0V47.5a3.5 3.5 0 0 0 3.5 3.5h30.625a1.75 1.75 0 1 0 0-3.5z"></path>
                    </g>
                  </svg>
                </div>
              </div>



              {/* Footer del post - stats (colores invertidos) */}
              <div className="p-3">
                <div className="flex items-center gap-3 text-gray-700 text-sm">
                  {/* Corazón (like) */}
                  <button className="hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {/* Comentario */}
                  <button className="hover:text-gray-400 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>
                </div>

                {/* Likes */}
                <div className="mt-2">
                  <span className="text-gray-900 text-sm font-semibold">
                    {formatNumber(post.like_count)} likes
                  </span>
                </div>

                {/* Caption (truncado) */}
                <div className="mt-1">
                  <span className="text-gray-700 text-sm">
                    <span className="font-semibold mr-1 text-gray-900">{post.username}</span>
                    {post.caption.length > 100
                      ? post.caption.substring(0, 100) + '...'
                      : post.caption}
                  </span>
                </div>

                {/* Tiempo */}
                <div className="mt-1">
                  <span className="text-gray-400 text-xs">
                    {formatRelativeDate(post.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More - igual que Flockler */}
        {hasMore && (
          <div className="text-center mt-12">
            <button
              onClick={loadMore}
              disabled={isLoading}
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full transition-colors disabled:opacity-50"
            >
              {isLoading ? 'LOADING...' : 'LOAD MORE POSTS'}
            </button>
          </div>
        )}
      </div>

      {/* Modal/Lightbox - vista detallada del post */}
      {selectedPost && (
        <InstagramPostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </section>
  );
};

// Modal para ver el post completo (estilo Instagram)
const InstagramPostModal = ({ post, onClose }: { post: InstagramPost; onClose: () => void }) => {
  const [showFullCaption, setShowFullCaption] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const caption = post.caption;
  const isLongCaption = caption.length > 200;
  const displayCaption = showFullCaption ? caption : caption.substring(0, 200);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full bg-neutral-900 rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col md:flex-row">
          {/* Imagen izquierda */}
          <div className="md:w-2/3 bg-black flex items-center justify-center">
            {post.media_type === 'VIDEO' ? (
              <video
                src={post.media_url}
                controls
                className="w-full h-auto max-h-[70vh] object-contain"
                poster={post.media_url}
              />
            ) : (
              <img
                src={post.media_url}
                alt="Instagram post"
                className="w-full h-auto max-h-[70vh] object-contain"
              />
            )}
          </div>

          {/* Información derecha - estilo Instagram */}
          <div className="md:w-1/3 flex flex-col">
            {/* Header - perfil */}
            <div className="p-4 flex items-center gap-3 border-b border-neutral-800">
              <img
                src={post.profile_picture}
                alt={post.username}
                className="w-8 h-8 rounded-full"
              />
              <div className="flex-1">
                <span className="text-white text-sm font-semibold">{post.username}</span>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Caption */}
            <div className="flex-1 p-4 overflow-y-auto max-h-[40vh]">
              <div className="mb-4">
                <span className="text-white text-sm">
                  <span className="font-semibold mr-1">{post.username}</span>
                  {displayCaption}
                  {isLongCaption && !showFullCaption && (
                    <button
                      onClick={() => setShowFullCaption(true)}
                      className="text-gray-500 text-sm ml-1"
                    >
                      ... more
                    </button>
                  )}
                  {showFullCaption && (
                    <button
                      onClick={() => setShowFullCaption(false)}
                      className="text-gray-500 text-sm ml-1"
                    >
                      less
                    </button>
                  )}
                </span>
              </div>

              {/* Tiempo */}
              <div className="text-gray-500 text-xs mb-3">
                {new Date(post.timestamp).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

            {/* Footer - stats y acciones */}
            <div className="p-4 border-t border-neutral-800">
              <div className="flex items-center gap-4 mb-3">
                <button className="text-white hover:text-red-500 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
                <button className="text-white hover:text-gray-300 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </button>
              </div>
              <div className="text-white text-sm font-semibold mb-2">
                {formatNumber(post.like_count)} likes
              </div>
              <a
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 text-xs hover:text-gray-400 transition-colors"
              >
                View on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};