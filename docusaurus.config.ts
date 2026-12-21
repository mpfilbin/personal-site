import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import books from './src/data/books.json';

// The bookshelf stays out of the navbar and sitemap until there are books on it.
const hasBooks = books.length > 0;

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
    title: 'Michael Filbin',
    tagline: 'Building scalable SaaS platforms with a focus on architecture, security, and engineering quality.',
    favicon: 'img/favicon.ico',
    plugins: [
        'docusaurus-plugin-sass'
    ],

    headTags: [
        // The preview deployment must never compete with the production site in search results.
        ...(process.env.DEPLOY_ENV === 'preview'
            ? [{tagName: 'meta' as const, attributes: {name: 'robots', content: 'noindex, nofollow'}}]
            : []),
        // Structured data that helps search engines connect the site to a person.
        {
            tagName: 'script',
            attributes: {type: 'application/ld+json'},
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'WebSite',
                        '@id': 'https://mike.filb.in/#website',
                        url: 'https://mike.filb.in/',
                        name: 'Michael Filbin',
                        inLanguage: 'en',
                        publisher: {'@id': 'https://mike.filb.in/#person'},
                    },
                    {
                        '@type': 'Person',
                        '@id': 'https://mike.filb.in/#person',
                        name: 'Michael Filbin',
                        alternateName: 'Mike Filbin',
                        url: 'https://mike.filb.in/',
                        image: 'https://mike.filb.in/img/headshots/headshot_400.webp',
                        jobTitle: 'Principal Software Engineer',
                        worksFor: {'@type': 'Organization', name: 'Workday', url: 'https://workday.com'},
                        alumniOf: {'@type': 'CollegeOrUniversity', name: 'University of Colorado', url: 'https://ucdenver.edu'},
                        address: {'@type': 'PostalAddress', addressRegion: 'CO', addressCountry: 'US'},
                        knowsAbout: ['Software architecture', 'Application security', 'Quality engineering', 'TypeScript', 'Node.js', 'Cloud computing', 'SaaS'],
                        sameAs: [
                            'https://www.linkedin.com/in/michael-filbin',
                            'https://github.com/mpfilbin',
                        ],
                    },
                ],
            }),
        },
    ],
    // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
    future: {
        v4: true, // Improve compatibility with the upcoming Docusaurus v4
    },

    // Set the production url of your site here
    url: 'https://mike.filb.in',
    // Set the /<baseUrl>/ pathname under which your site is served
    // For GitHub pages deployment, it is often '/<projectName>/'
    baseUrl: '/',
    // One canonical URL form (/about/) for every page, matching canonical links and the sitemap.
    trailingSlash: true,

    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    organizationName: 'mpfilbin', // Usually your GitHub org/user name.
    projectName: 'personal-site', // Usually your repo name.

    onBrokenLinks: 'throw',

    // Even if you don't use internationalization, you can use this field to set
    // useful metadata like html lang. For example, if your site is Chinese, you
    // may want to replace "en" with "zh-Hans".
    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: './sidebars.ts',
                },
                sitemap: {
                    // Google ignores these hints.
                    changefreq: null,
                    priority: null,
                    // Empty placeholder sections that would only dilute the site in search results.
                    ignorePatterns: ['/blog/**', '/docs/**', ...(hasBooks ? [] : ['/books/**'])],
                },
                blog: {
                    showReadingTime: true,
                    feedOptions: {
                        type: ['rss', 'atom'],
                        xslt: true,
                    },
                    onInlineTags: 'warn',
                    onInlineAuthors: 'warn',
                    onUntruncatedBlogPosts: 'warn',
                },
                theme: {
                    customCss: './src/css/custom.scss',
                },
            } satisfies Preset.Options,
        ],
    ],

    themeConfig: {
        // Default social sharing image (1200x630)
        image: 'img/social-card.jpg',
        metadata: [
            {name: 'author', content: 'Michael Filbin'},
        ],
        colorMode: {
            defaultMode: 'light',
            disableSwitch: true,
            respectPrefersColorScheme: false,
        },
        navbar: {
            title: 'Mike Filbin',
            style: 'dark',
            logo: {
                alt: 'Mike Filbin Headshot',
                src: 'img/headshots/headshot_96.webp',
            },
            items: [

                {to: '/about', label: 'About Me', position: 'left'},
                {to: '/resume', label: 'Resume', position: 'left'},
                {to: '/projects', label: 'Projects', position: 'left'},
                ...(hasBooks ? [{to: '/books', label: 'Bookshelf', position: 'left' as const}] : []),
                {
                    label: 'Runs',
                    position: 'left', // or 'right'
                    items: [
                        {
                            label: 'All routes',
                            to: '/running',
                        },
                        {
                            label: 'Golden Leaf Half Marathon',
                            to: '/running/routes/golden-leaf',
                        },
                        {
                            label: 'Chatfield Inner Loop',
                            to: '/running/routes/chatfield',
                        },
                        {
                            label: 'Buffalo Loop (Conifer)',
                            to: '/running/routes/buffalo-loop',
                        },
                        {
                            label: 'Flying J Ranch (Evergreen)',
                            to: '/running/routes/flying-j',
                        },
                        {
                            label: 'Elk Meadows Inner Loop (Evergreen)',
                            to: '/running/routes/elk-meadows-inner',
                        },
                        {
                            label: 'Elk Meadows Outer Loop (Evergreen)',
                            to: '/running/routes/elk-meadows-outer',
                        },
                        {
                            label: 'Mount Falcon (Morrison)',
                            to: '/running/routes/mount-falcon',
                        },
                        {
                            label: 'Green Mountain (Golden)',
                            to: '/running/routes/green-mountain',
                        },
                        {
                            label: 'Fehringer Ranch Open Space (Littleton)',
                            to: '/running/routes/fehringer-ranch',
                        },
                        {
                            label: 'Bear Creek Lake Park (Lakewood)',
                            to: '/running/routes/bear-creek',
                        },
                        {
                            label: 'Highline Canal East',
                            to: '/running/routes/highline-east',
                        },
                        {
                            label: 'Highline Canal West',
                            to: '/running/routes/highline-west',
                        },
                        {
                            label: 'Belmar Loop (Lakewood)',
                            to: '/running/routes/belmar-loop',
                        },
                    ]
                },
                {
                    href: 'https://github.com/mpfilbin',
                    label: 'GitHub',
                    position: 'right',
                },
            ],
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'Social',
                    items: [
                        {
                            label: 'LinkedIn',
                            href: 'https://www.linkedin.com/in/michael-filbin',
                        }
                    ],
                },
                {
                    title: 'More',
                    items: [
                        {
                            label: 'Knowledge Base',
                            href: 'https://knowledge.filb.in'
                        }
                    ],
                },
            ],
            copyright: `Copyright © ${new Date().getFullYear()} Michael Filbin. All Rights Reserved.`,
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
        },
    } satisfies Preset.ThemeConfig,
};

export default config;
