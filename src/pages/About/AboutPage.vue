<template>
  <section
      id="about"
      class="relative overflow-hidden w-full"
      :class="[props.showLess ? 'md:h-screen !important' : '']"
  >
    <div
        class="about-bg absolute inset-0 -z-10 w-full h-full bg-no-repeat bg-cover bg-right bg-[url('/home.jpg')] grayscale"></div>


    <AboutHero class="px-4 lg:px-10 max-lg:min-h-[unset]"/>
    <div
        v-if="!showLess"
        class="flex flex-col gap-4 py-12 min-h-[calc(2*64px+1rem+6rem)] [&_img]:grayscale [&_img]:opacity-45 [&_img]:transition-all [&_img]:duration-300 hover:[&_img]:opacity-90 hover:[&_img]:grayscale-0"
    >
      <template v-if="stackMounted">
      <LogoLoop :logos="stackRow1" direction="left" :speed="55" :logo-height="64" :gap="8" pause-on-hover fade-out fade-out-color="#18181b" aria-label="Tech stack, row 1 of 2"/>
      <LogoLoop :logos="stackRow2" direction="right" :speed="55" :logo-height="64" :gap="8" pause-on-hover fade-out fade-out-color="#18181b" aria-label="Tech stack, row 2 of 2"/>
      </template>
    </div>
    <div  class="content-wrapper flex flex-col gap-24 px-4 lg:px-10">
      <div v-if="!showLess" class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        <div><Languages/></div>
        <div class="col-span-2"><EducationList :cards="data.info.cards.education"/></div>
      </div>
      <InfoCards v-if="!showLess" title="experience" :cards="data.info.cards.experience"/>

    </div>
  </section>
  <PageHeaderRedirect :subtitles="['Go Ahead', 'Next Page']" text="contacts"
                      class="text-white bg-black" redirect="/contacts"/>
</template>

<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref} from "vue";
import AboutHero from "./AboutHero.vue";
import {useAbout} from "@/shared/sanity/useAbout.ts";

const data = useAbout();
import LogoLoop from "@/components/bits/LogoLoop.vue";
import InfoCards from "@/components/InfoCards.vue";
import EducationList from "@/components/EducationList.vue";
import Languages from "@/components/Languages.vue";
import PageHeaderRedirect from "@/components/PageHeaderRedirect/PageHeaderRedirect.vue";

type IProps = {
  showLess?: boolean
}

const props = withDefaults(defineProps<IProps>(),{showLess: false})

// Ленту стека (~100 <img>) монтируем не в кадре перехода на страницу, а в первый
// свободный момент после него: иначе её DOM/стили/слои ложатся на переключение
// роута и подтормаживают скролл. Высота под неё зарезервирована (min-h), без CLS.
const stackMounted = ref(false)
let idleId: number | undefined
onMounted(() => {
  const show = () => { stackMounted.value = true }
  idleId = typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(show, {timeout: 1000})
      : window.setTimeout(show, 200)
})
onBeforeUnmount(() => {
  if (idleId === undefined) return
  if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId)
  window.clearTimeout(idleId)
})

const stackHalf = Math.ceil(data.stack.length / 2)
const stackRow1 = data.stack.slice(0, stackHalf).map(src => ({ src, alt: 'tech logo' }))
const stackRow2 = data.stack.slice(stackHalf).map(src => ({ src, alt: 'tech logo' }))
</script>