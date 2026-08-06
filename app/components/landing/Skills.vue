<template>
    <section id="skills" class="py-16 md:py-24">
        <div class="container px-24 mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
                <div class="flex flex-col justify-start items-start gap-6">
                    <BaseBadge class="uppercase py-2 px-4">
                        Skills
                    </BaseBadge>

                    <div class="text-3xl">
                        Nível de conhecimento
                    </div>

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
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div class="space-y-6">

                    <h3 class="text-xl font-semibold text-fg">
                        Outras competências
                    </h3>

                    <div class="grid grid-cols-2 gap-4">
                        <div
                            v-for="item in competencies"
                            :key="item.id"
                            class="flex items-center gap-3 p-3.5 rounded-xl transition-all duration-200 group hover:border-primary cursor-default bg-card border border-fg/12"
                        >
                            <Icon
                                :name="item.icon"
                                class="text-primary text-base"
                            />

                            <span class="text-sm font-medium text-fg-2">
                                {{ item.title }}
                            </span>
                        </div>
                    </div>

                    <div class="pt-2 space-y-3">

                        <p class="text-sm font-medium text-fg">
                            Idiomas
                        </p>

                        <div class="flex gap-3">
                            <div
                                v-for="item in languages"
                                :key="item.id"
                                class="px-3 py-2 rounded-xl text-center bg-surface"
                            >
                                <p class="text-xs font-semibold text-primary">
                                    {{ item.title }}
                                </p>

                                <p class="text-xs text-fg-2">
                                    {{ item.subtitle }}
                                </p>
                            </div>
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
import { languages } from '~/data/languages';
</script>