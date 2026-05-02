import { NavItem, Video, Album, SocialLink, Photo, InstagramPost } from '../types';

// Datos del menú de navegación
export const navItems: NavItem[] = [
  {
    id: 'nav-tour',
    label: 'Tour',
    href: '#tour',
    imgDefault: '/assets/images/menu/menu-tour-01.jpg',
    imgHover: '/assets/images/menu/menu-tour-02.jpg',
  },
  {
    id: 'nav-videos',
    label: 'Videos',
    href: '#videos',
    imgDefault: '/assets/images/menu/menu-videos-01.jpg',
    imgHover: '/assets/images/menu/menu-videos-02.png',
  },
  {
    id: 'nav-music',
    label: 'Music',
    href: '#music',
    imgDefault: '/assets/images/menu/menu-music-01.jpg',
    imgHover: '/assets/images/menu/menu-music-02.png',
  },
  {
    id: 'nav-photos',
    label: 'Photos',
    href: '#photos',
    imgDefault: '/assets/images/menu/menu-photos-01.jpg',
    imgHover: '/assets/images/menu/menu-photos-02.png',
  },
  {
    id: 'nav-merch',
    label: 'Merch',
   // href: 'https://store.avrillavigne.com',
   href: '/merch',
    imgDefault: '/assets/images/menu/menu-merch.jpg',
    imgHover: '/assets/images/menu/menu-merch-02.png',
    isExternal: true,
  },
];

// Datos de videos (de YouTube)
export const videos: Video[] = [
  {
    id: 'video-1',
    title: 'Avril Lavigne - Young & Dumb (feat. Simple Plan) (Official Video)',
    youtubeId: 'gRX3Gm-YPRY',
    thumbnail: 'https://img.youtube.com/vi/gRX3Gm-YPRY/maxresdefault.jpg',
    duration: '3:34',
    publishedAt: '2024-11-15',
  },
  {
    id: 'video-2',
    title: 'Avril Lavigne - Love It When You Hate Me (feat. blackbear) (Official Music Video)',
    youtubeId: 'lPi1jj12WC8',
    thumbnail: 'https://img.youtube.com/vi/lPi1jj12WC8/maxresdefault.jpg',
    duration: '3:30',
    publishedAt: '2022-02-25',
  },
  {
    id: 'video-3',
    title: 'Avril Lavigne - Bois Lie (feat. Machine Gun Kelly)',
    youtubeId: 'QaVBweIutfQ',
    thumbnail: 'https://img.youtube.com/vi/QaVBweIutfQ/maxresdefault.jpg',
    duration: '3:04',
    publishedAt: '2022-02-25',
  },
  {
    id: 'video-4',
    title: 'Avril Lavigne - Bite Me (Official Video)',
    youtubeId: 'ciqUEV9F0OY',
    thumbnail: 'https://img.youtube.com/vi/ciqUEV9F0OY/maxresdefault.jpg',
    duration: '3:00',
    publishedAt: '2021-11-10',
  },
  {
    id: 'video-5',
    title: 'Avril Lavigne - Head Above Water (Official Video)',
    youtubeId: 'EKF6ghfcQic',
    thumbnail: 'https://img.youtube.com/vi/EKF6ghfcQic/maxresdefault.jpg',
    duration: '4:18',
    publishedAt: '2018-09-19',
  },
  {
    id: 'video-6',
    title: 'Avril Lavigne - Here\'s to Never Growing Up (Official Video)',
    youtubeId: 'sXd2WxoOP5g',
    thumbnail: 'https://img.youtube.com/vi/sXd2WxoOP5g/maxresdefault.jpg',
    duration: '3:35',
    publishedAt: '2013-04-09',
  },
  {
    id: 'video-7',
    title: 'Avril Lavigne - Wish You Were Here (Official Video)',
    youtubeId: 'VT1-sitWRtY',
    thumbnail: 'https://img.youtube.com/vi/VT1-sitWRtY/maxresdefault.jpg',
    duration: '4:01',
    publishedAt: '2011-09-09',
  },
  {
    id: 'video-8',
    title: 'Avril Lavigne - Smile (Official Video)',
    youtubeId: 'KagvExF-ijc',
    thumbnail: 'https://img.youtube.com/vi/KagvExF-ijc/maxresdefault.jpg',
    duration: '3:30',
    publishedAt: '2011-05-31',
  },
  {
    id: 'video-9',
    title: 'Avril Lavigne - What The Hell (Official Video)',
    youtubeId: 'tQmEd_UeeIk',
    thumbnail: 'https://img.youtube.com/vi/tQmEd_UeeIk/maxresdefault.jpg',
    duration: '3:48',
    publishedAt: '2011-01-10',
  },
  {
    id: 'video-10',
    title: 'Avril Lavigne - Losing Grip (Official Video)',
    youtubeId: 'LOcKckBLouM',
    thumbnail: 'https://img.youtube.com/vi/LOcKckBLouM/maxresdefault.jpg',
    duration: '4:11',
    publishedAt: '2009-10-02',
  },
  {
    id: 'video-11',
    title: 'Avril Lavigne - I\'m With You (Official Video)',
    youtubeId: 'dGR65RWwzg8',
    thumbnail: 'https://img.youtube.com/vi/dGR65RWwzg8/maxresdefault.jpg',
    duration: '3:53',
    publishedAt: '2009-10-02',
  },
  {
    id: 'video-12',
    title: 'Avril Lavigne - Complicated (Official Video)',
    youtubeId: '5NPBIwQyPWE',
    thumbnail: 'https://img.youtube.com/vi/5NPBIwQyPWE/maxresdefault.jpg',
    duration: '4:13',
    publishedAt: '2009-10-02',
  },
  {
    id: 'video-13',
    title: 'Avril Lavigne - Sk8er Boi (Official Video)',
    youtubeId: 'TIy3n2b7V9k',
    thumbnail: 'https://img.youtube.com/vi/TIy3n2b7V9k/maxresdefault.jpg',
    duration: '3:33',
    publishedAt: '2009-10-02',
  },
  {
    id: 'video-14',
    title: 'Avril Lavigne - Girlfriend (Official Video)',
    youtubeId: 'cQ25-glGRzI',
    thumbnail: 'https://i.ytimg.com/vi/Bg59q4puhmg/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCVYxcrmRhIEordvDvC8cZLk8-anA',
    duration: '3:47',
    publishedAt: '2009-10-02',
  },
  {
    id: 'video-15',
    title: 'Avril Lavigne - My Happy Ending (Official Video)',
    youtubeId: 's8QYxmpuyxg',
    thumbnail: 'https://img.youtube.com/vi/s8QYxmpuyxg/maxresdefault.jpg',
    duration: '4:15',
    publishedAt: '2009-10-02',
  },
];

// Datos de álbumes
export const albums: Album[] = [
  {
    id: 'album-greatest-hits',
    title: 'Greatest Hits',
    year: '2024',
    coverImage: '/assets/images/albums/Avril_Lavigne_Greatest_Hits_85ffe1d173.jpeg',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/4gZBiIgQ9tZs7BS1CwAwtX',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Lo mejor de Avril Lavigne en un solo álbum',
     bgColor: '#EB83B0', // Verde Spotify para destacar el Greatest Hits
  },
  {
    id: 'album-let-go-20',
    title: 'Let Go (20th Anniversary)',
    year: '2022',
    coverImage: '/assets/images/albums/AvrilLavigne_LetGo20_Cover_2000-1533x1536.jpg',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/7JxjNcaooYpX0JcfNQMxqs',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Edición especial del álbum debut 20 aniversario',
     bgColor: '#B43531', // Verde Spotify para destacar el Let Go 20
  },
  {
    id: 'album-love-sux-deluxe',
    title: 'Love Sux (Deluxe)',
    year: '2022',
    coverImage: '/assets/images/albums/AVRIL-LOVE-SUX-DELUXE-COVER_FINAL-1536x1536.jpg',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/6RmbogR9qpWasS4ZNa7cuK',
    storeUrl: 'https://store.avrillavigne.com/collections/love-sux',
    description: 'Edición deluxe del último álbum de estudio',
    bgColor: '#707070', 
  },
  {
    id: 'album-love-sux',
    title: 'Love Sux',
    year: '2022',
    coverImage: '/assets/images/albums/AL7-1536x1536.jpg',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/5pkQpJAHxy9BzwA7E1UWxF',
    storeUrl: 'https://store.warnermusic.com/en/warner-music-store/atlantic-records/avril-lavigne/',
    description: 'Séptimo álbum de estudio con Travis Barker',
    bgColor: '#DD5000',
  },
  {
    id: 'album-head-above-water',
    title: 'Head Above Water',
    year: '2019',
    coverImage: '/assets/images/albums/AvrilLavigne_HeadAboveWater_1500-768x768.jpeg',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/3FrkD0TTaXBuW19vuEhDGz',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Álbum inspirado en su lucha contra la enfermedad de Lyme',
    bgColor: '#6C6253',
  },
  {
    id: 'album-avril-lavigne',
    title: 'Avril Lavigne',
    year: '2013',
    coverImage: '/assets/images/albums/Screenshot-2024-11-16-at-11.41.58 AM-768x768.png',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/7qjA5gbagHWVbqKUgVt49l',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Quinto álbum homónimo',
    bgColor: '#453126',
  },
  {
    id: 'album-goodbye-lullaby',
    title: 'Goodbye Lullaby',
    year: '2011',
    coverImage: '/assets/images/albums/Screenshot-2024-11-16-at-11.42.11 AM-768x768.png',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/1COPJyU2PpM2Itcob3vhFF',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Cuarto álbum de estudio con temas más íntimos',
    bgColor: '#55892F',
  },
  {
    id: 'album-best-damn-thing',
    title: 'The Best Damn Thing',
    year: '2007',
    coverImage: '/assets/images/albums/Screenshot-2024-11-16-at-11.42.22 AM-768x768.png',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/6lqE05fiHWJVYYdMVJNj38',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Tercer álbum con el hit "Girlfriend"',
    bgColor: '#FF3076',
  },
  {
    id: 'album-under-my-skin',
    title: 'Under My Skin',
    year: '2004',
    coverImage: '/assets/images/albums/Screenshot-2024-11-16-at-11.42.33 AM.png',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/7851Vsjv3apS52sXUik6iF',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Segundo álbum de estudio',
    bgColor:"#5E5E5E"
  },
  {
    id: 'album-let-go',
    title: 'Let Go',
    year: '2002',
    coverImage: '/assets/images/albums/Screenshot-2024-11-16-at-11.42.45 AM-768x768.png',
    spotifyEmbedUrl: 'https://open.spotify.com/embed/album/3zXjR3y2dUWklKmmp6lEhy',
    storeUrl: 'https://store.avrillavigne.com/collections/music',
    description: 'Álbum debut que la lanzó a la fama mundial.Incluye los clásicos "Complicated" y "Sk8er Boi".',
    bgColor: '#365977',
  },
];

// Redes sociales
export const socialLinks: SocialLink[] = [
  {
    id: 'social-facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/avrillavigne/',
    iconDefault: '/assets/images/social/icon-facebook-1.jpg',
    iconHover: '/images/social/icon-facebook-2.jpg',
  },
  {
    id: 'social-twitter',
    name: 'Twitter',
    url: 'https://twitter.com/AvrilLavigne',
    iconDefault: '/assets/images/social/icon-x-1.jpg',
    iconHover: '/images/social/icon-x-2.jpg',
  },
  {
    id: 'social-instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/avrillavigne/',
    iconDefault: '/assets/images/social/icon-instagram-1.jpg',
    iconHover: '/images/social/icon-instagram-2.jpg',
  },
  {
    id: 'social-youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/channel/UC_k8KFBzEf0uQ8LRFSAgSUA',
    iconDefault: '/assets/images/social/icon-youtube-1.jpg',
    iconHover: '/images/social/icon-youtube-2.jpg',
  },
  {
    id: 'social-apple',
    name: 'Apple Music',
    url: 'https://music.apple.com/us/artist/avril-lavigne/459885',
    iconDefault: '/assets/images/social/icon-apple-1.jpg',
    iconHover: '/images/social/icon-apple-2.jpg',
  },
  {
    id: 'social-spotify',
    name: 'Spotify',
    url: 'https://open.spotify.com/artist/0p4nmQO2msCgU4IF37Wi3j',
    iconDefault: '/assets/images/social/icon-spotify-1.jpg',
    iconHover: '/images/social/icon-spotify-2.jpg',
  },
  {
    id: 'social-tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@avrillavigne',
    iconDefault: '/assets/images/social/icon-tiktok-1.jpg',
    iconHover: '/images/social/icon-tiktok-2.jpg',
  },
  {
    id: 'social-snapchat',
    name: 'Snapchat',
    url: 'https://www.snapchat.com/add/avrillavigne',
    iconDefault: '/assets/images/social/icon-snapchat-1.png',
    iconHover: '/images/social/icon-snapchat-2.png',
  },
  
];

// Datos de fotos (galería)
export const photos: Photo[] = [
  {
    id: 'photo-1',
    url: 'https://avrillavigne.com/wp-content/uploads/2024/11/photo1.jpg',
    thumbnail: 'https://avrillavigne.com/wp-content/uploads/2024/11/photo1-300x300.jpg',
    title: 'Avril Lavigne Live 2024',
    category: 'Live',
  },
  {
    id: 'photo-2',
    url: 'https://avrillavigne.com/wp-content/uploads/2024/11/photo2.jpg',
    thumbnail: 'https://avrillavigne.com/wp-content/uploads/2024/11/photo2-300x300.jpg',
    title: 'Studio Session',
    category: 'Behind the Scenes',
  },
  // ... puedes agregar más fotos según la galería real
];


export const photosMockData: Photo[] = [
  {
    id: 'photo-1',
    url: 'https://media-api.flockler.com/instagram/image/3749830175631677611',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3749830175631677611',
    title: 'When We Were Young Fest 2025',
    category: 'Live Performance',
    likes: 592777,
  },
  {
    id: 'photo-2',
    url: 'https://media-api.flockler.com/instagram/image/3748325284505324021',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3748325284505324021',
    title: 'Backstage Moments',
    category: 'Behind the Scenes',
    likes: 115275,
  },
  {
    id: 'photo-3',
    url: 'https://media-api.flockler.com/instagram/image/3747972119234952234',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3747972119234952234',
    title: 'Night 2 with Simple Plan',
    category: 'Live Performance',
    likes: 99006,
  },
  {
    id: 'photo-4',
    url: 'https://media-api.flockler.com/instagram/image/3747044554207066440',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3747044554207066440',
    title: 'When We Were Young Day 1',
    category: 'Live Performance',
    likes: 301713,
  },
  {
    id: 'photo-5',
    url: 'https://media-api.flockler.com/instagram/image/3741154617142118934',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3741154617142118934',
    title: 'Getting Ready for the Show',
    category: 'Behind the Scenes',
    likes: 239546,
  },
  {
    id: 'photo-6',
    url: 'https://media-api.flockler.com/instagram/image/3730946088917910361',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3730946088917910361',
    title: 'Birthday Celebration with Billy Idol',
    category: 'Events',
    likes: 191905,
  },
  {
    id: 'photo-7',
    url: 'https://media-api.flockler.com/instagram/image/3727406377326333752',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3727406377326333752',
    title: 'Studio Session',
    category: 'Studio',
    likes: 110903,
  },
  {
    id: 'photo-8',
    url: 'https://media-api.flockler.com/instagram/image/3727405280926862005',
    thumbnail: 'https://media-api.flockler.com/instagram/image/3727405280926862005',
    title: 'Housewarming Party',
    category: 'Events',
    likes: 160578,
  },
  // Puedes agregar más fotos aquí...
];


export const instagramPosts: InstagramPost[] = [
  // Post 1 - Young & Dumb Fest
  {
    id: '163256722',
    media_url: 'https://media-api.flockler.com/instagram/image/3749830175631677611',
    permalink: 'https://www.instagram.com/p/DQKEq1ikRir/',
    caption: 'Last weekend "We were YOUNG & DUMB and we had everything" …..thanks to my boys @simpleplan for rocking w/ me, thanks to everyone who came out to the shows and thanks @whenwewereyoungfest 🖤💚☠️🩷',
    media_type: 'IMAGE',
    timestamp: '2025-10-23T15:50:12.000Z',
    like_count: 593354,
    comments_count: 4053,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 2 - When We Were Young Fest (corazones)
  {
    id: '163182213',
    media_url: 'https://media-api.flockler.com/instagram/image/3748325284505324021',
    permalink: 'https://www.instagram.com/p/DQEufydjgn1/',
    caption: '💚🖤 When We Were Young Fest 💚🖤',
    media_type: 'IMAGE',
    timestamp: '2025-10-21T14:00:00.000Z',
    like_count: 115567,
    comments_count: 1288,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 3 - Night 2 with Deryck Whibley
  {
    id: '163164726',
    media_url: 'https://media-api.flockler.com/instagram/image/3747972119234952234',
    permalink: 'https://www.instagram.com/p/DQDeMjrETwq/',
    caption: 'When We Were Young Fest Night 2 🖤💚🖤 what an amazing way to close out the weekend! Special thank you to @deryckwhibley for jumping up onstage with me! You all were so loud and brought out great energy! Xoxox',
    media_type: 'IMAGE',
    timestamp: '2025-10-21T02:18:35.000Z',
    like_count: 99247,
    comments_count: 823,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 4 - Day 1 Fest
  {
    id: '163125302',
    media_url: 'https://media-api.flockler.com/instagram/image/3747044554207066440',
    permalink: 'https://www.instagram.com/p/DQALStbEvlI/',
    caption: 'When We Were Young Fest Day 1 🩷🖤🩷 had a blast with so many friends! Who is ready for day 2?',
    media_type: 'IMAGE',
    timestamp: '2025-10-19T19:35:40.000Z',
    like_count: 301934,
    comments_count: 2657,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 5 - Getting ready for Young & Dumb
  {
    id: '162909379',
    media_url: 'https://media-api.flockler.com/instagram/image/3741154617142118934',
    permalink: 'https://www.instagram.com/p/DPrQE2EkYoW/',
    caption: 'Who\'s ready to get YOUNG & DUMB with us next week at When We Were Young Festival?? 💚🤘',
    media_type: 'IMAGE',
    timestamp: '2025-10-11T16:33:25.000Z',
    like_count: 239685,
    comments_count: 2485,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 6 - Birthday with Billy Idol
  {
    id: '162535943',
    media_url: 'https://media-api.flockler.com/instagram/image/3730946088917910361',
    permalink: 'https://www.instagram.com/p/DPG-7NSFcNZ/',
    caption: 'Birthday week is off to an amazing start thanks to these icons. Thank you @billyidol for having me out last night and for my birthday cake!!! 📸 @alexkjustice',
    media_type: 'IMAGE',
    timestamp: '2025-09-27T14:30:00.000Z',
    like_count: 192009,
    comments_count: 3830,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 7 - Hearts post
  {
    id: '162400108',
    media_url: 'https://media-api.flockler.com/instagram/image/3727406377326333752',
    permalink: 'https://www.instagram.com/p/DO6aFn-D884/',
    caption: '💕💕💕',
    media_type: 'IMAGE',
    timestamp: '2025-09-22T17:18:07.000Z',
    like_count: 111036,
    comments_count: 1825,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
  // Post 8 - Paris Hilton housewarming
  {
    id: '162399927',
    media_url: 'https://media-api.flockler.com/instagram/image/3727405280926862005',
    permalink: 'https://www.instagram.com/p/DO6Z1q3j4q1/',
    caption: 'Congratulations @parishilton!! We had the best time at your #SlivingtonManor housewarming!! I had a blast kicking off Club Paris with you!! 💕',
    media_type: 'IMAGE',
    timestamp: '2025-09-22T17:15:57.000Z',
    like_count: 160691,
    comments_count: 1141,
    username: 'avrillavigne',
    profile_picture: 'https://media-api.flockler.com/instagram/profile_image/avrillavigne',
  },
];


// Información del footer
export const footerInfo = {
  copyright: '© 2026 Avril Lavigne. All rights reserved.',
  logo: '/assets/images/avril-logo.png',
  newsletter: {
    enabled: true,
    formId: '22rcrMVA9',
  },
};

// Configuración de Bandsintown
export const bandsintownConfig = {
  artistId: '93',
  artistName: 'Avril Lavigne',
  affiliateCode: 'js_avrillavigne.com',
};

// Imágenes del hero
export const heroImages = {
  desktop: '/assets/images/AL3.jpg',
  mobile: '/images/AL3.jpg',
  background: '/images/2025bg-scaled.jpg',
};

// Títulos de secciones (GIFs animados)
export const sectionTitles = {
  tour: '/assets/images/tour.gif',
  videos: '/assets/images/video.gif',
  music: '/assets/images/music-1.gif',
  photos: '/assets/images/photos-2.gif',
};