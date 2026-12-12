import { defineConfig } from 'astro/config';
import remarkHeadingId from 'remark-heading-id';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';

// import astroBrokenLinksChecker from 'astro-broken-link-checker';

// https://astro.build/config
export default defineConfig({
  site: 'https://docs.firegiant.com',
  trailingSlash: "always",
  vite: {
    server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8788',
          changeOrigin: false,
        },
      },
    },
  },
  markdown: {
    processor: unified(),
    remarkPlugins: [remarkHeadingId],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.startsWith('https://docs.firegiant.com/wix3/')
    }),
    starlight({
      title: 'FireGiant Docs',
      logo: {
        dark: './src/assets/firegiant-logo-black.svg',
        light: './src/assets/firegiant-logo-standard.svg',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/firegiant/docs/' },
        { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/@firegiantco/' },
        { icon: 'email', label: 'Contact', href: 'https://www.firegiant.com/contact/' },
        { icon: 'rss', label: 'RSS', href: 'https://www.firegiant.com/blog/rss.xml' },
      ],
      customCss: [
        './src/styles/custom.css',
        './src/fonts/font-face.css',
      ],
      components: {
        // Override the default `Head` component to add our page tracking.
        Head: './src/components/starlight/Head.astro',
        Header: './src/components/starlight/Header.astro',
        // Boost schema reference pages in Pagefind results.
        MarkdownContent: './src/components/starlight/MarkdownContent.astro',
        PageTitle: './src/components/starlight/PageTitle.astro',
        // Override the default `SiteTitle` component to link to both firegiant.com and docs.firegiant.com.
        SiteTitle: './src/components/starlight/SiteTitle.astro',
      },
      sidebar: [
        { label: 'Quick Start', collapsed: false, items: [{ autogenerate: { directory: 'quick-start', collapsed: true } }] },

        { label: 'HeatWave', collapsed: true, items: [
          'heatwave',
          'heatwave/creating-new-wix-projects',
          'heatwave/converting-wix-v3-projects',
          'heatwave/adding-wix-extensions',
          'heatwave/adding-project-references',
          'heatwave/building-wix-projects',
          'heatwave/release-notes',
          'heatwave/reporting-bugs',
          { label: 'Build Tools', collapsed: true, items: [
            'heatwave/build-tools',
            'heatwave/build-tools/firegiant-licensing',
            { label: 'Advanced Harvesting', collapsed: true, items: [{ autogenerate: { directory: '/heatwave/build-tools/harvesting', collapsed: true } }] },
            { label: 'Bundle Application Framework', collapsed: true, items: [{ autogenerate: { directory: '/heatwave/build-tools/fgba', collapsed: true } }] },
            { label: 'MSIX', collapsed: true, items: [{ autogenerate: { directory: '/heatwave/build-tools/msix', collapsed: true } }] },
            'heatwave/build-tools/driver',
            'heatwave/build-tools/protected-services',
            'heatwave/build-tools/support',
          ] },
        ] },

        { label: 'WiX Toolset', collapsed: true, items: [
          'wix',
          { label: 'Open Source Maintenance Fee', items: [
            { label: 'Pay the fee', link: 'wix/osmf/' },
            { label: 'FAQ', link: 'wix/osmf/faq/' },
          ] },
          'wix/using-wix',
          'wix/gethelp',

          { label: 'What\'s new in WiX', collapsed: true, items: [{ autogenerate: { directory: '/wix/whatsnew', collapsed: true } }] },

          { label: 'Tutorial', collapsed: true, items: [
            { label: 'Tutorial Introduction', link: 'wix/tutorial/' },
            { label: 'Sprint 1: Welcome to the team', collapsed: true, items: [{ autogenerate: { directory: 'wix/tutorial/sprint1', collapsed: true } }] },
            { label: 'Sprint 2: Installing the app', collapsed: true, items: [{ autogenerate: { directory: 'wix/tutorial/sprint2', collapsed: true } }] },

            { label: 'Sprint 3: Testing, virtually', collapsed: true, items: [{ autogenerate: { directory: 'wix/tutorial/sprint3', collapsed: true } }] },
            { label: 'Sprint 4: Blocking packages', collapsed: true, items: [{ autogenerate: { directory: 'wix/tutorial/sprint4', collapsed: true } }] },
            { label: 'Sprint 5: Using WiX extensions', collapsed: true, items: [{ autogenerate: { directory: 'wix/tutorial/sprint5', collapsed: true } }] },

            { label: 'Product Backlog', link: 'wix/tutorial/product-backlog/' },
          ] },

          { label: 'Tools and concepts', collapsed: true, items: [
            'wix/tools/identifiers',
            'wix/tools/msbuild',
            'wix/tools/preprocessor',
            'wix/tools/payloads',
            'wix/tools/signing',
            'wix/tools/validation',
            'wix/tools/dtf',
            'wix/tools/patches',
            'wix/tools/codepage',
            'wix/tools/wixexe'
          ] },

          { label: 'WiX extensions and custom actions', collapsed: true, items: [{ autogenerate: { directory: '/wix/tools/wixext', collapsed: true } }] },
          { label: 'Burn', collapsed: true, items: [{ autogenerate: { directory: '/wix/tools/burn', collapsed: true } }] },

          { label: 'Development', collapsed: true, items: [{ autogenerate: { directory: '/wix/development', collapsed: true } }] },
          { label: 'WiX v3', badge: { text: 'deprecated', variant: 'danger' }, collapsed: true, items: [
            'wix/wix3',
            { label: 'WiX v3 Tutorial', badge: { text: 'deprecated', variant: 'danger' }, collapsed: true, items: [
              'wix3/tutorial',
              { label: 'Getting Started', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/Getting Started', collapsed: true } }] },
              { label: 'User Interface', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/User Interface', collapsed: true } }] },
              { label: 'Events and Actions', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/Events and Actions', collapsed: true } }] },
              { label: 'Upgrades and Modularization', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/Upgrades and Modularization', collapsed: true } }] },
              { label: 'Net and .NET', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/net-and-net', collapsed: true } }] },
              { label: 'COM, Expression Syntax, Miscellanea', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/COM, Expression Syntax, Miscellanea', collapsed: true } }] },
              { label: 'SQL', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/SQL', collapsed: true } }] },
              { label: 'User Interface Revisited', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/User Interface Revisited', collapsed: true } }] },
              { label: 'Transforms', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/Transforms', collapsed: true } }] },
              { label: 'Standard Libraries', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/Standard Libraries', collapsed: true } }] },
              { label: 'Localization', collapsed: true, items: [{ autogenerate: { directory: '/wix3/tutorial/Localization', collapsed: true } }] }
            ] },
          ] },
        ] },

        { label: 'API Reference', collapsed: true, items: [
          { label: 'FireGiant Bundle Application Framework API', collapsed: true, items: [{ autogenerate: { directory: '/firegiant/api/firegiantbundleapplicationframework', collapsed: true } }] },
          { label: 'WiX Toolset API', collapsed: true, items: [{ autogenerate: { directory: '/wix/api', collapsed: true } }] },
          ] },
        { label: 'Schema Reference', collapsed: true, items: [
          { label: 'WiX Core Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/wxs', collapsed: true } }] },
          { label: 'Localization Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/wxl', collapsed: true } }] },
          { label: 'Bootstrapper Application Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/bal', collapsed: true } }] },
          { label: 'COM+ Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/complus', collapsed: true } }] },
          { label: 'Dependency Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/dependency', collapsed: true } }] },
          { label: 'DifxApp Extension Schema', badge: { text: 'deprecated', variant: 'danger' }, collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/difxapp', collapsed: true } }] },
          { label: 'DirectX Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/directx', collapsed: true } }] },
          { label: 'Firewall Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/firewall', collapsed: true } }] },
          { label: 'HTTP Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/http', collapsed: true } }] },
          { label: 'IIS Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/iis', collapsed: true } }] },
          { label: 'MSMQ Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/msmq', collapsed: true } }] },
          { label: '.NET Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/netfx', collapsed: true } }] },
          { label: 'PowerShell Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/powershell', collapsed: true } }] },
          { label: 'SQL Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/sql', collapsed: true } }] },
          { label: 'UI Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/ui', collapsed: true } }] },
          { label: 'Util Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/util', collapsed: true } }] },
          { label: 'VisualStudio Extension Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/vs', collapsed: true } }] },

          { label: 'Theme UI Schema', collapsed: true, items: [{ autogenerate: { directory: '/wix/schema/thmutil', collapsed: true } }] },

          { label: 'HeatWave Build Tools Schema', badge: { text: 'FireGiant', variant: 'caution' }, collapsed: true, items: [{ autogenerate: { directory: '/firegiant/schema/buildtools', collapsed: true } }] },
          { label: 'HeatWave Build Tools MSIX Schema', badge: { text: 'FireGiant', variant: 'caution' }, collapsed: true, items: [{ autogenerate: { directory: '/firegiant/schema/msix', collapsed: true } }] }
        ] },
      ],
    })
    // , astroBrokenLinksChecker({  logFilePath: 'broken-links.log', checkExternalLinks: false })
  ],
});
