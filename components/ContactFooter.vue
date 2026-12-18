<script setup lang="ts">
import {
  Mail,
  Linkedin,
  ArrowUpRight,
  Check,
  Copy,
  Sparkles,
  Clock,
} from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { profile, sectionCopy } from '~/data/portfolio'

const copy = sectionCopy.contact

const mailtoSubject = 'Project Inquiry — [Company/Product]'
const mailtoBody = `Hi Marcelo,

What we're building:
What's slowing it down:
What success looks like:

Thanks,`

const email = 'marcelomatias.0198@gmail.com'

const mailtoHref = computed(() => {
  return `mailto:${email}?subject=${encodeURIComponent(
    mailtoSubject,
  )}&body=${encodeURIComponent(mailtoBody)}`
})

const copiedEmail = ref(false)
const copiedTemplate = ref(false)

async function copyEmail() {
  await navigator.clipboard.writeText(email)
  copiedEmail.value = true
  setTimeout(() => {
    copiedEmail.value = false
  }, 2000)
}

async function copyTemplate() {
  await navigator.clipboard.writeText(`${mailtoSubject}\n\n${mailtoBody}`)
  copiedTemplate.value = true
  setTimeout(() => {
    copiedTemplate.value = false
  }, 2000)
}

const checklist = [
  'What you’re building or fixing',
  'What’s slowing it down right now',
  'What success looks like (timeline / outcome)',
]
</script>

<template>
  <footer
    id="contact"
    aria-labelledby="contact-title"
    class="relative overflow-hidden border-t border-white/10 bg-surface/[0.12]"
  >
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="bg-grid mask-fade-b absolute inset-0 opacity-20" />
      <div
        class="absolute -top-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[130px]"
      />
    </div>

    <div class="container-page section-pad relative z-10">
      <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <!-- LEFT -->
        <div class="lg:col-span-5">
          <SectionHeading
            :eyebrow="copy.eyebrow"
            :title="copy.title"
            :description="copy.description"
            title-id="contact-title"
          />

          <div
            class="group relative mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black/75 p-5 backdrop-blur-md sm:p-6"
          >
            <div
              class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              aria-hidden="true"
            />

            <div class="flex flex-wrap items-center justify-between gap-3">
              <span
                class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white"
              >
                <span class="relative flex h-2 w-2">
                  <span
                    class="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60"
                  />
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                Available for select projects
              </span>

              <span
                class="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
              >
                <Sparkles class="h-3.5 w-3.5 text-white/60" />
                Next quarter open
              </span>
            </div>

            <div
              class="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-4 text-[13px] text-neutral-400"
            >
              <span class="inline-flex items-center gap-1.5">
                <Clock class="h-3.5 w-3.5 text-white/50" />
                {{ profile.responseTime }}
              </span>
              <span class="text-white/20" aria-hidden="true">•</span>
              <span>Davao City, Philippines · GMT+8</span>
            </div>
          </div>
        </div>

        <!-- RIGHT -->
        <div class="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          <!-- DIRECT EMAIL -->
          <div
            class="group relative overflow-hidden rounded-2xl border border-white/20 bg-black/75 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 sm:col-span-2 sm:p-6"
          >
            <div
              class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
              aria-hidden="true"
            />
            <div
              class="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.06] blur-3xl"
              aria-hidden="true"
            />

            <div class="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div class="min-w-0 space-y-2">
                <div class="flex items-center gap-2">
                  <span
                    class="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-white"
                  >
                    <Mail class="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span class="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                    Direct Channel
                  </span>
                </div>

                <a
                  :href="`mailto:${email}`"
                  class="block truncate text-base font-semibold tracking-tight text-white transition-colors hover:text-neutral-300 sm:text-lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ email }}
                </a>
                <p class="text-[13px] text-neutral-400">
                  Skip the forms. Reach my inbox directly with project context.
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-2.5 sm:flex-shrink-0">
                <button
                  id="copy-email"
                  class="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white transition-all hover:border-white/40 hover:bg-white/[0.12] active:scale-[0.98]"
                  @click="copyEmail"
                >
                  <component :is="copiedEmail ? Check : Copy" class="h-3.5 w-3.5" />
                  {{ copiedEmail ? 'Copied!' : 'Copy email' }}
                </button>

                <a
                  :href="mailtoHref"
                  class="group/cta inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-neutral-200 active:scale-[0.98]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send email
                  <ArrowUpRight
                    class="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          <!-- LINKEDIN -->
          <div
            class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-black/85 sm:p-6"
          >
            <div class="flex items-center justify-between">
              <span
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-white"
              >
                <Linkedin class="h-4 w-4" aria-hidden="true" />
              </span>
              <ArrowUpRight
                class="h-4 w-4 text-white/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </div>

            <div class="mt-5">
              <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                LinkedIn
              </p>
              <p class="mt-1.5 text-[13px] leading-relaxed text-neutral-300">
                Prefer DMs or want to review full work history and endorsements?
              </p>
            </div>

            <a
              href="https://linkedin.com/in/marcelomatias"
              class="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-neutral-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on LinkedIn
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <!-- WHAT TO INCLUDE -->
          <div
            class="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-black/85 sm:p-6"
          >
            <div>
              <div class="flex items-center justify-between">
                <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  What to Include
                </p>
                <span class="h-1.5 w-1.5 rounded-full bg-white/40" aria-hidden="true" />
              </div>

              <ul class="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-neutral-300">
                <li v-for="item in checklist" :key="item" class="flex items-start gap-2.5">
                  <Check class="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-white/80" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div class="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-4">
              <button
                id="copy-template"
                class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.05] px-3 py-2 text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.1]"
                @click="copyTemplate"
              >
                <component :is="copiedTemplate ? Check : Copy" class="h-3.5 w-3.5" />
                {{ copiedTemplate ? 'Copied!' : 'Copy template' }}
              </button>

              <a
                :href="mailtoHref"
                class="inline-flex items-center gap-1 text-xs text-neutral-400 transition-colors hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                Use mailto
                <ArrowUpRight class="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>