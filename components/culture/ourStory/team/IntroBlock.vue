<template>
    <div class="team-intro-block">
        <div class="team-title-block">
            <h2>{{t('title.word1')}} <span>{{t('title.word2')}}</span> {{t('title.word3')}}</h2>
            <p>{{t('text')}}</p>
        </div>
        <div class="team-contact-blocks">
            <div class="team-contact-block">
                <img src="/culture/team/team-image-1.webp" alt="image" class="max-md:hidden">
                <img src="/culture/team/team-image-1-mob.webp" alt="image" class="md:hidden">
                <div class="team-contact-content">
                    <h4>INGE</h4>
                    <a href="mailto:test@gmail.com">{{t('contact')}}</a>
                </div>
            </div>
            <div class="team-contact-block">
                <img src="/culture/team/team-image-2.webp" alt="image" class="max-md:hidden">
                <img src="/culture/team/team-image-2-mob.webp" alt="image" class="md:hidden">
                <div class="team-contact-content">
                    <h4>RUBY</h4>
                    <a href="mailto:test@gmail.com">{{t('contact')}}</a>
                </div>
            </div>
            <div class="team-contact-block">
                <img src="/culture/team/team-image-3.webp" alt="image" class="max-md:hidden">
                <img src="/culture/team/team-image-3-mob.webp" alt="image" class="md:hidden">
                <div class="team-contact-content">
                    <h4>FREDERIQUE</h4>
                    <a href="mailto:test@gmail.com">{{t('contact')}}</a>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/culture/team/intro-block.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: 
    word1: "MEET"
    word2: "the"
    word3: "TEAM"
  text: "Queens don't compete"
  contact: "CONTACT"
nl:
  title: 
    word1: "MEET"
    word2: "the"
    word3: "TEAM"
  text: "Queens don't compete"
  contact: "CONTACT"
</i18n>