<script setup>
import Layout from '../../shared/components/Layout.vue'
import AboutSection from './components/AboutSection.vue'
import ArtPreviewSection from './components/ArtPreviewSection.vue'
import BackgroundSection from './components/BackgroundSection.vue'
import ContactSection from './components/ContactSection.vue'
import ResearchSection from './components/ResearchSection.vue'
import WelcomeSection from './components/WelcomeSection.vue'
</script>

<template>
  <Layout>
    <WelcomeSection />
    <ResearchSection />
    <AboutSection />
    <ArtPreviewSection />
    <BackgroundSection />
    <ContactSection />
  </Layout>
</template>
