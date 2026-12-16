/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Anurag Basant',
  author: 'Anurag Basant',
  headerTitle: 'Anurag’s Blog',
  description: 'Science, Technology and Life',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://anuragbasant.com',
  siteRepo: 'https://github.com/Anurag9292/anuragbasant-blog',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  mastodon: '',
  email: 'anuragbasant@gmail.com',
  github: 'https://github.com/Anurag9292',
  x: 'https://x.com/abldr2',
  twitterHandle: '@abldr2',
  facebook: '',
  youtube: '',
  linkedin: 'https://www.linkedin.com/in/anurag-basant/',
  threads: '',
  instagram: '',
  medium: '',
  bluesky: '',
  locale: 'en-US',
  stickyNav: false,
  analytics: {
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
  },
  newsletter: {
    provider: 'buttondown',
  },
  comments: {
    provider: 'giscus',
    giscusConfig: {
      // Public Giscus ids (from giscus.app); env vars override them if set
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO || 'Anurag9292/anuragbasant-blog',
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID || 'R_kgDOOVvrFw',
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY || 'Announcements',
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || 'DIC_kwDOOVvrF84DNmF-',
      mapping: 'pathname',
      reactions: '1',
      metadata: '0',
      theme: 'light',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'en',
    },
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
