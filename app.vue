<script setup lang="ts">
import { profile, site, solutions, techCategories } from '~/data/portfolio'
import PreloaderTerminal from '~/components/PreloaderTerminal.vue'

useHashScrollWatcher()

const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl).replace(/\/$/, '')
const basePath = String(runtimeConfig.app.baseURL || '/').replace(/\/$/, '')
const canonicalUrl =
  basePath && basePath !== '/' && !siteUrl.endsWith(basePath)
    ? `${siteUrl}${basePath}/`
    : `${siteUrl}/`

useSeoMeta({
  title: site.title,
  description: site.description,
  ogType: 'website',
  ogTitle: site.title,
  ogDescription: site.description,
  ogUrl: canonicalUrl,
  viewport: 'width=device-width, initial-scale-1',
  ogSiteName: profile.name,
  ogImage: site.ogImage,
  ogImageAlt: `${profile.name} — ${profile.role}`,
  twitterCard: 'summary',
  twitterTitle: site.title,
  twitterDescription: site.description,
  twitterImage: site.ogImage,
  robots: 'index, follow',
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  description: site.description,
  email: `mailto:${profile.email}`,
  url: canonicalUrl,
  image: site.ogImage,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Davao City',
    addressCountry: 'PH',
  },
  sameAs: profile.social.filter((link) => link.label !== 'Email').map((link) => link.href),
  knowsAbout: [
    ...new Set([
      ...techCategories.flatMap((category) => [
        ...category.primaryItems,
        ...(category.secondaryItems ?? []),
      ]),
      ...solutions.map((solution) => solution.title),
    ]),
  ],
}

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(personSchema),
    },
  ],
})
</script>

<template>
  <div id="top" class="relative min-h-screen overflow-x-clip">
    <PreloaderTerminal />

    <div id="site-shell">
      <ElectricBackground />
      <a href="#main-content" class="skip-link">Skip to content</a>

      <AppNavbar />

      <main id="main-content" tabindex="-1" class="outline-none">
        <HeroSection />
        <SolutionsGrid />
        <ProjectsShowcase />
        <TrackRecordTimeline />
        <TechStackMatrix />
      </main>

      <ContactFooter />
    </div>
  </div>
</template>
