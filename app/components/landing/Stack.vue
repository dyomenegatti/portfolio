<template>
  <section id="stack" class="py-16 md:py-24">
    <div class="container px-10 mx-auto space-y-14">
      <div class="flex flex-col items-center gap-6">
        <BaseBadge class="uppercase py-2 px-4">
          stack
        </BaseBadge>

        <h2 class="text-2xl">
          Tecnologias
        </h2>

        <p class="text-fg-2 text-center max-w-2xl">
          Ferramentas que uso para criar produtos modernos, performáticos e bem estruturados.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        <div
          v-for="item in stacks"
          :key="item.id"
          class="space-y-6 rounded-3xl border border-border p-8 shadow-sm"
        >
          <div class="font-semibold uppercase text-primary text-sm">
            {{ item.name }}
          </div>

          <div class="flex flex-wrap gap-2">
            <BaseBadge
              v-for="stack in item.stacks"
              :key="stack"
              variant="outlined"
            >
              {{ stack }}
            </BaseBadge>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { stacks } from '~/data/stacks';
</script>