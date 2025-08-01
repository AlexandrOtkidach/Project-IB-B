<template>
  <div
    ref="container"
    :id="id"
    class="marquee-wrapper"
    :class="redBlock ? 'red-block' : ''"
  >
    <div ref="content" class="marquee-text">
      <span v-for="n in repeatCount" :key="n">{{ text }}&nbsp;</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import gsap from 'gsap';

const props = defineProps({
  redBlock: {
    type: Boolean,
    default: false,
  },
  direction: {
    type: String,
    default: 'left',
  },
  text: {
    type: String,
    required: true,
  },
  id: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
});

const container = ref(null);
const content = ref(null);
const repeatCount = ref(20);

onMounted(() => {
  const containerWidth = container.value.offsetWidth;
  const singleText = document.createElement('span');
  singleText.style.visibility = 'hidden';
  singleText.style.position = 'absolute';
  singleText.innerText = props.text;
  document.body.appendChild(singleText);
  const textWidth = singleText.offsetWidth;
  document.body.removeChild(singleText);
  repeatCount.value = Math.ceil(containerWidth / textWidth) + 5;

  setTimeout(() => {
    if (props.direction == 'left') {
      gsap.to(content.value, {
        xPercent: -75,
        duration: props.duration,
        ease: 'linear',
        repeat: -1,
      });
    } else {
      gsap.fromTo(
        content.value,
        { xPercent: -75 },
        {
          xPercent: 0,
          duration: props.duration,
          ease: 'linear',
          repeat: -1,
        },
      );
    }
  }, 0);
});
</script>

<style scoped>
@import '/assets/global/running-line.css';
</style>
