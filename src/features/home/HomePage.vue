<script setup>
import Layout from '../../shared/components/Layout.vue'
import AboutSection from './components/AboutSection.vue'
import ArtPreviewSection from './components/ArtPreviewSection.vue'
import ResumeSection from './components/ResumeSection.vue'
import { education } from '../../content/education'
import { experience } from '../../content/experience'
import ContactSection from './components/ContactSection.vue'
import ResearchSection from './components/ResearchSection.vue'
import WelcomeSection from './components/WelcomeSection.vue'
</script>

<template>
  <Layout>
    <WelcomeSection />
    <ResearchSection />
    <AboutSection />
    <ResumeSection
      id="experience"
      title="Experience"
      :items="experience"
      cv
    />
    <ResumeSection
      id="education"
      title="Education"
      :items="education"
    />
    <ArtPreviewSection />
    <ContactSection />
  </Layout>
</template>
