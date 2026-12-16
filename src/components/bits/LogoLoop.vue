<template>
  <div ref="containerRef" :class="rootClasses" :style="containerStyle" role="region" :aria-label="ariaLabel">

    <div
      ref="trackRef"
      :class="[
        'flex will-change-transform select-none relative z-0',
        'motion-reduce:transform-none',
        isVertical ? 'flex-col h-max w-full' : 'flex-row w-max'
      ]"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
    >
      <ul
        v-for="copyIndex in copyCount"
        :key="`copy-${copyIndex - 1}`"
        :class="['flex items-center', isVertical && 'flex-col']"
        role="list"
        :aria-hidden="copyIndex > 1 ? true : undefined"
        :ref="
          el => {
            if (copyIndex === 1) seqRef = el as HTMLUListElement | null;
          }
        "
      >
        <li
          v-for="(item, itemIndex) in logos"
          :key="`${copyIndex - 1}-${itemIndex}`"
          :class="[
            'flex-none text-[length:var(--logoloop-logoHeight)] leading-[1]',
            isVertical ? 'mb-[var(--logoloop-gap)]' : 'mr-[var(--logoloop-gap)]',
            scaleOnHover && 'overflow-visible group/item'
          ]"
          role="listitem"
        >
          <slot v-if="$slots.renderItem" name="renderItem" :item="item" :index="`${copyIndex - 1}-${itemIndex}`" />
          <template v-else>
            <a
              v-if="item.href"
              :class="[
                'inline-flex items-center no-underline rounded',
                'transition-opacity duration-200 ease-linear',
                'hover:opacity-80',
                'focus-visible:outline focus-visible:outline-current focus-visible:outline-offset-2'
              ]"
              :href="item.href"
              :aria-label="getItemAriaLabel(item) || 'logo link'"
              target="_blank"
              rel="noreferrer noopener"
            >
              <LogoContent :item="item" :scale-on-hover="scaleOnHover" />
            </a>
            <LogoContent v-else :item="item" :scale-on-hover="scaleOnHover" />
          </template>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch, type CSSProperties } from 'vue';

export type LogoItemNode = {
  node: string;
  href?: string;
  title?: string;
  ariaLabel?: string;
};

export type LogoItemImage = {
  src: string;
  alt?: string;
  href?: string;
  title?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
};

export type LogoItem = LogoItemNode | LogoItemImage;

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

const ANIMATION_CONFIG = {
  // Для бесшовной прокрутки достаточно перекрыть вьюпорт плюс одну копию,
  // которая уезжает за край. Запас в 2 копии давал лишнюю сотню <img> на /about.
  MIN_COPIES: 2,
  COPY_HEADROOM: 1
} as const;

const props = withDefaults(defineProps<LogoLoopProps>(), {
  speed: 120,
  direction: 'left',
  width: '100%',
  logoHeight: 28,
  gap: 32,
  pauseOnHover: undefined,
  hoverSpeed: undefined,
  fadeOut: false,
  scaleOnHover: false,
  ariaLabel: 'Partner logos'
});

const containerRef = ref<HTMLDivElement | null>(null);
const trackRef = ref<HTMLDivElement | null>(null);
const seqRef = ref<HTMLUListElement | null>(null);

const seqWidth = ref<number>(0);
const seqHeight = ref<number>(0);
const copyCount = ref<number>(ANIMATION_CONFIG.MIN_COPIES);
const isHovered = ref<boolean>(false);


const isVertical = computed(() => props.direction === 'up' || props.direction === 'down');

const effectiveHoverSpeed = computed<number | undefined>(() => {
  if (props.hoverSpeed !== undefined) return props.hoverSpeed;
  if (props.pauseOnHover === true) return 0;
  if (props.pauseOnHover === false) return undefined;
  return 0; // default: pause on hover
});

const targetVelocity = computed(() => {
  const magnitude = Math.abs(props.speed);
  let directionMultiplier: number;
  if (isVertical.value) {
    directionMultiplier = props.direction === 'up' ? 1 : -1;
  } else {
    directionMultiplier = props.direction === 'left' ? 1 : -1;
  }
  const speedMultiplier = props.speed < 0 ? -1 : 1;
  return magnitude * directionMultiplier * speedMultiplier;
});

const cssVariables = computed(() => ({
  '--logoloop-gap': `${props.gap}px`,
  '--logoloop-logoHeight': `${props.logoHeight}px`,
  ...(props.fadeOutColor ? { '--logoloop-fadeColor': props.fadeOutColor } : {})
}));

const rootClasses = computed(() =>
  [
    'relative group',
    isVertical.value ? 'overflow-hidden h-full inline-block' : 'overflow-x-hidden',
    '[--logoloop-gap:32px]',
    '[--logoloop-logoHeight:28px]',
    '[--logoloop-fadeColorAuto:#ffffff]',
    'dark:[--logoloop-fadeColorAuto:#0b0b0b]',
    props.scaleOnHover && 'py-[calc(var(--logoloop-logoHeight)*0.1)]',
    props.className
  ].filter(Boolean)
);

const containerStyle = computed(() => {
  const w = typeof props.width === 'number' ? `${props.width}px` : props.width;
  return {
    ...(isVertical.value ? (w !== '100%' && w ? { width: w } : {}) : { width: w ?? '100%' }),
    ...cssVariables.value,
    ...(props.style ?? {})
  };
});

const isNodeItem = (item: LogoItem): item is LogoItemNode => 'node' in item;

const getItemAriaLabel = (item: LogoItem): string | undefined => {
  if (isNodeItem(item)) return item.ariaLabel ?? item.title;
  return item.alt ?? item.title;
};

const handleMouseEnter = () => {
  if (effectiveHoverSpeed.value !== undefined) isHovered.value = true;
};

const handleMouseLeave = () => {
  if (effectiveHoverSpeed.value !== undefined) isHovered.value = false;
};

const updateDimensions = async () => {
  await nextTick();

  const containerWidth = containerRef.value?.clientWidth ?? 0;
  const sequenceRect = seqRef.value?.getBoundingClientRect?.();
  const sequenceWidth = sequenceRect?.width ?? 0;
  const sequenceHeight = sequenceRect?.height ?? 0;

  if (isVertical.value) {
    const parentHeight = containerRef.value?.parentElement?.clientHeight ?? 0;
    if (containerRef.value && parentHeight > 0) {
      const targetHeight = Math.ceil(parentHeight);
      if (containerRef.value.style.height !== `${targetHeight}px`) {
        containerRef.value.style.height = `${targetHeight}px`;
      }
    }
    if (sequenceHeight > 0) {
      seqHeight.value = Math.ceil(sequenceHeight);
      const viewport = containerRef.value?.clientHeight ?? parentHeight ?? sequenceHeight;
      const copiesNeeded = Math.ceil(viewport / sequenceHeight) + ANIMATION_CONFIG.COPY_HEADROOM;
      copyCount.value = Math.max(ANIMATION_CONFIG.MIN_COPIES, copiesNeeded);
    }
  } else if (sequenceWidth > 0) {
    seqWidth.value = Math.ceil(sequenceWidth);
    const copiesNeeded = Math.ceil(containerWidth / sequenceWidth) + ANIMATION_CONFIG.COPY_HEADROOM;
    copyCount.value = Math.max(ANIMATION_CONFIG.MIN_COPIES, copiesNeeded);
  }
};

let resizeObserver: ResizeObserver | null = null;

const setupResizeObserver = () => {
  if (!window.ResizeObserver) {
    window.addEventListener('resize', updateDimensions);
    updateDimensions();
    return () => window.removeEventListener('resize', updateDimensions);
  }

  resizeObserver = new ResizeObserver(updateDimensions);
  if (containerRef.value) resizeObserver.observe(containerRef.value);
  if (seqRef.value) resizeObserver.observe(seqRef.value);
  updateDimensions();

  return () => {
    resizeObserver?.disconnect();
    resizeObserver = null;
  };
};

const setupImageLoader = () => {
  const images = seqRef.value?.querySelectorAll('img') ?? [];

  if (images.length === 0) {
    updateDimensions();
    return () => {};
  }

  let remaining = images.length;
  const handleLoad = () => {
    remaining -= 1;
    if (remaining === 0) updateDimensions();
  };

  images.forEach(img => {
    const htmlImg = img as HTMLImageElement;
    if (htmlImg.complete) {
      handleLoad();
    } else {
      htmlImg.addEventListener('load', handleLoad, { once: true });
      htmlImg.addEventListener('error', handleLoad, { once: true });
    }
  });

  return () => {
    images.forEach(img => {
      img.removeEventListener('load', handleLoad);
      img.removeEventListener('error', handleLoad);
    });
  };
};

// Движение — CSS-анимация, а не rAF-цикл: compositor крутит transform сам,
// без пересчёта стилей и перерисовки ~сотни <img> на каждом кадре в main thread.
// Именно этот цикл давал подтормаживание скролла при переходе на /about.
const KEYFRAMES_ID = 'logoloop-keyframes';
const ensureKeyframes = () => {
  if (typeof document === 'undefined' || document.getElementById(KEYFRAMES_ID)) return;
  const style = document.createElement('style');
  style.id = KEYFRAMES_ID;
  style.textContent =
    '@keyframes logoloop-x{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(-1*var(--logoloop-seq)),0,0)}}' +
    '@keyframes logoloop-y{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,calc(-1*var(--logoloop-seq)),0)}}';
  document.head.appendChild(style);
};

const applyPlayState = () => {
  const track = trackRef.value;
  if (!track) return;
  // Пауза на ховере (hoverSpeed 0 / pauseOnHover). Иные hoverSpeed CSS-анимация
  // не поддерживает — тогда лента просто продолжает ехать.
  const paused = isHovered.value && effectiveHoverSpeed.value === 0;
  track.style.animationPlayState = paused ? 'paused' : 'running';
};

const startAnimationLoop = () => {
  const track = trackRef.value;
  if (!track) return () => {};

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const seqSize = isVertical.value ? seqHeight.value : seqWidth.value;
  const velocity = targetVelocity.value;

  if (prefersReduced || seqSize <= 0 || velocity === 0) {
    track.style.animation = 'none';
    track.style.transform = 'translate3d(0, 0, 0)';
    return () => {};
  }

  ensureKeyframes();
  track.style.transform = '';
  track.style.setProperty('--logoloop-seq', `${seqSize}px`);
  track.style.animation = `${isVertical.value ? 'logoloop-y' : 'logoloop-x'} ${seqSize / Math.abs(velocity)}s linear infinite ${velocity < 0 ? 'reverse' : 'normal'}`;
  applyPlayState();

  return () => {
    track.style.animation = 'none';
  };
};

let cleanupResize: (() => void) | undefined;
let cleanupImages: (() => void) | undefined;
let cleanupAnimation: (() => void) | undefined;

const cleanup = () => {
  cleanupResize?.();
  cleanupImages?.();
  cleanupAnimation?.();
};

onMounted(async () => {
  await nextTick();
  setTimeout(() => {
    cleanupResize = setupResizeObserver();
    cleanupImages = setupImageLoader();
    cleanupAnimation = startAnimationLoop();
  }, 10);
});

onUnmounted(() => {
  cleanup();
});

watch(
  [() => props.logos, () => props.gap, () => props.logoHeight, () => props.direction],
  async () => {
    await nextTick();
    cleanupImages?.();
    cleanupImages = setupImageLoader();
    cleanupAnimation?.();
    cleanupAnimation = startAnimationLoop();
  },
  { deep: true }
);

watch(isHovered, applyPlayState);

// Ширина последовательности известна только после замера — перезапускаем анимацию с ней.
watch([seqWidth, seqHeight, () => props.speed, () => props.direction, () => props.hoverSpeed, () => props.pauseOnHover], () => {
  cleanupAnimation?.();
  cleanupAnimation = startAnimationLoop();
});
</script>

<script lang="ts">
import { defineComponent, h } from 'vue';

const LogoContent = defineComponent({
  name: 'LogoContent',
  props: {
    item: {
      type: Object as () => LogoItem,
      required: true
    },
    scaleOnHover: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    const isNodeItem = (item: LogoItem): item is LogoItemNode => 'node' in item;

    return () => {
      const scaleClass = props.scaleOnHover
        ? 'transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-120'
        : '';

      if (isNodeItem(props.item)) {
        return h('span', {
          class: [
            'inline-flex items-center',
            'motion-reduce:transition-none',
            scaleClass,
            'text-[length:var(--logoloop-logoHeight)] [&>i]:text-[length:var(--logoloop-logoHeight)] [&>i]:leading-[1]'
          ]
            .filter(Boolean)
            .join(' '),
          innerHTML: props.item.node,
          'aria-hidden':
            !!(props.item as LogoItemNode).href && !(props.item as LogoItemNode).ariaLabel ? true : undefined
        });
      }

      return h('img', {
        class: [
          'h-[var(--logoloop-logoHeight)] w-auto block object-contain',
          '[-webkit-user-drag:none] pointer-events-none',
          '[image-rendering:-webkit-optimize-contrast]',
          'motion-reduce:transition-none',
          scaleClass
        ]
          .filter(Boolean)
          .join(' '),
        src: props.item.src,
        srcset: (props.item as LogoItemImage).srcSet,
        sizes: (props.item as LogoItemImage).sizes,
        width: (props.item as LogoItemImage).width,
        height: (props.item as LogoItemImage).height,
        alt: (props.item as LogoItemImage).alt ?? '',
        title: props.item.title,
        loading: 'lazy',
        decoding: 'async',
        draggable: false
      });
    };
  }
});

export { LogoContent };
</script>
