<template>
  <section id="skills" class="py-16 md:py-24">
    <div class="container px-24 mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div class="flex flex-col justify-start items-start gap-6">
            <BaseBadge class="uppercase py-2 px-4">Skills</BaseBadge>

            <div class="text-3xl">Nível de conhecimento</div>

            <div class="flex flex-col gap-5 w-full">
                <div
                    v-for="skill in skills"
                    :key="skill.id"
                    class="flex flex-col gap-2"
                >
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-fg">
                            {{ skill.name }}
                        </span>

                        <span class="text-sm text-fg-2">
                            {{ skill.level }}%
                        </span>
                    </div>

                    <div class="h-2 w-full overflow-hidden rounded-full bg-surface">
                        <div
                            class="h-full rounded-full bg-primary transition-all duration-500"
                            :style="{ width: `${skill.level}%` }"
                        ></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-col items-center justify-center gap-6">
            <div class="text-2xl">Outras competências</div>

            <div class="grid grid-cols-2 max-[980px]:grid-cols-1 gap-6 items-center">
                <div
                    v-for="item in competencies"
                    :key="item.id"
                    class="bg-card border border-fg/12 rounded-xl px-2 py-4 flex items-center gap-3"
                >
                    <Icon
                        name="lucide:circle-small"
                        class="w-4 h-4 text-primary"
                    />

                    {{ item.title }}
                </div>
            </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { competencies } from '~/data/competencies';
import { skills } from '~/data/skills';
</script>
