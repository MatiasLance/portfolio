<script setup lang="ts">
import { CodeXml, Database, CreditCard, Cloud, Workflow, ShieldCheck } from 'lucide-vue-next'
import type { Component } from 'vue'
import { sectionCopy, techCategories } from '~/data/portfolio'
import type { TechIconName } from '~/types/portfolio'

const copy = sectionCopy.stack

const techIcons = {
  frontend: CodeXml,
  backend: Database,
  cloud: Cloud,
  payments: CreditCard,
  automation: Workflow,
  quality: ShieldCheck,
} satisfies Record<TechIconName, Component>
</script>

<template>
  <section
    id="stack"
    aria-labelledby="stack-title"
    class="section-pad relative border-t border-white/10 bg-surface/[0.12]"
  >
    <div class="container-page">
      <SectionHeading
        :eyebrow="copy.eyebrow"
        :title="copy.title"
        :description="copy.description"
        title-id="stack-title"
      />

      <div class="grid gap-4 sm:grid-cols-2">
        <article
          v-for="(category, index) in techCategories"
          :key="category.id"
          class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/30 p-5 transition duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface/50 hover:shadow-card"
        >
          <div
            class="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/[0.06] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />

          <div class="relative flex items-start justify-between gap-3">
            <span
              class="grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/[0.08] text-white/80"
            >
              <component :is="techIcons[category.icon]" class="h-4 w-4" aria-hidden="true" />
            </span>
            <span class="font-mono text-[9px] tracking-[0.16em] text-neutral-600" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
          </div>

          <h3 class="relative mt-5 text-[15px] font-semibold tracking-[-0.01em] text-white">
            {{ category.label }}
          </h3>
          <p class="relative mt-1.5 text-[12.5px] leading-relaxed text-neutral-500">
            {{ category.description }}
          </p>

          <div
            v-if="category.primaryItems.length > 0 || (category.secondaryItems?.length ?? 0) > 0"
            class="relative mt-auto pt-5"
          >
            <div class="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:gap-5">
              <ul
                v-if="category.primaryItems.length > 0"
                class="flex min-w-0 flex-1 flex-wrap content-start gap-1.5"
              >
                <li v-for="item in category.primaryItems" :key="item" class="pill">
                  {{ item }}
                </li>
              </ul>
              <ul
                v-if="(category.secondaryItems?.length ?? 0) > 0"
                class="flex min-w-0 flex-1 flex-wrap content-start gap-1.5"
              >
                <li v-for="item in category.secondaryItems" :key="item" class="pill pill--secondary">
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
