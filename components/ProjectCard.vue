<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { projectCategories } from '~/data/portfolio'
import type { PreviewTone, Project } from '~/types/portfolio'

const props = defineProps<{
  project: Project
}>()

const emit = defineEmits<{
  open: [project: Project]
}>()

const toneStyles: Record<PreviewTone, { wash: string; dot: string; text: string }> = {
  blue: {
    wash: 'from-white/20 via-white/[0.05] to-transparent',
    dot: 'bg-white',
    text: 'text-white/80',
  },
  emerald: {
    wash: 'from-white/15 via-white/[0.04] to-transparent',
    dot: 'bg-white/80',
    text: 'text-white/70',
  },
  violet: {
    wash: 'from-white/10 via-white/[0.03] to-transparent',
    dot: 'bg-white/60',
    text: 'text-white/60',
  },
  amber: {
    wash: 'from-white/[0.08] via-white/[0.02] to-transparent',
    dot: 'bg-white/40',
    text: 'text-white/50',
  },
}

const tone = computed(() => toneStyles[props.project.preview.tone])

const categoryLabel = computed(
  () =>
    projectCategories.find((category) => category.id === props.project.category)?.label ??
    'Case study',
)

const primaryLink = computed(() => props.project.links[0])

const hostname = computed(() => {
  const href = primaryLink.value?.href
  if (!href) return 'live platform'

  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return 'live platform'
  }
})
</script>

<template>
  <article
    class="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface/40 transition duration-300 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:bg-surface/70 hover:shadow-lift focus-within:border-white/30"
  >
    <div class="min-w-0 p-3 pb-0">
      <div
        class="relative h-[220px] overflow-hidden rounded-t-lg border-b border-line bg-gradient-to-br from-surface/30 via-surface/20 to-surface/30"
      >
        <div class="flex h-full items-center justify-center">
          <span class="text-5xl font-semibold tracking-widest text-white/20">
            {{ project.preview.monogram }}
          </span>
        </div>
      </div>
    </div>

    <div class="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
      <div class="flex min-w-0 items-center justify-between gap-3">
        <span
          class="font-mono text-[9px] uppercase tracking-[0.18em]"
          :class="tone.text"
        >
          {{ categoryLabel }}
        </span>

        <div class="flex shrink-0 items-center gap-2">
          <span
            v-if="project.status === 'In Progress'"
            class="rounded border border-white/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-300"
          >
            In Progress
          </span>

          <a
            v-if="primaryLink"
            :href="primaryLink.href"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-8 items-center gap-1 rounded-md text-[11px] font-medium text-neutral-400 transition-colors hover:text-white"
          >
            Live site
            <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <h3 class="mt-2.5 break-words text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
        {{ project.name }}
      </h3>

      <p class="mt-2 break-words text-base leading-relaxed text-neutral-400">
        {{ project.summary }}
      </p>

      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="tag in project.stack.slice(0, 5)"
          :key="tag"
          class="inline-flex max-w-full items-center gap-1 break-all rounded-md border border-line bg-surface/50 px-2.5 py-1 text-[10px] font-medium text-neutral-400"
        >
          {{ tag }}
        </span>
      </div>

      <dl class="mt-5 grid min-w-0 gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <div class="min-w-0">
          <dt class="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500">
            Business challenge
          </dt>
          <dd class="mt-1.5 break-words text-[12.5px] leading-relaxed text-neutral-500">
            {{ project.challenge }}
          </dd>
        </div>
        <div class="min-w-0">
          <dt class="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500">
            Delivered solution
          </dt>
          <dd class="mt-1.5 break-words text-[12.5px] leading-relaxed text-neutral-500">
            {{ project.solution }}
          </dd>
        </div>
      </dl>

      <div class="mt-auto flex min-w-0 flex-col items-center gap-3 border-t border-line pt-5">
        <div class="flex min-w-0 max-w-full items-baseline gap-2">
          <span class="shrink-0 font-mono text-lg font-medium tracking-tight text-white">
            {{ project.impact.value }}
          </span>
          <span class="truncate text-[11px] text-neutral-500">{{ project.impact.label }}</span>
        </div>

        <button
          type="button"
          class="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-white/[0.03] px-3 text-xs font-medium text-neutral-200 transition duration-200 hover:border-white/40 hover:bg-white/10 hover:text-white"
          @click="emit('open', project)"
        >
          View architecture
          <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </article>
</template>
