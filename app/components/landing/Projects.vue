<template>
    <section class="py-16 md:py-24">
        <div class="container px-10 mx-auto">
            <div class="grid grid-cols-1 gap-12 items-center">
                <div class="flex flex-col items-center justify-center gap-6">
                    <BaseBadge class="uppercase">
                        Projects
                    </BaseBadge>

                    <div class="text-2xl text-fg">
                        Trabalhos em destaque
                    </div>

                    <div class="flex flex-col gap-3">
                        <div class="text-fg-2 text-center">
                            Uma seleção dos projetos que mais me orgulho - cada um com um desafio único para resolver.
                        </div>
                    </div>

                    <div class="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
                        <div
                            v-for="project in projects"
                            :key="project.id"
                            class="rounded-2xl bg-card border border-fg/10"
                        >
                            <div class="relative h-48 overflow-hidden rounded-t-2xl rounded-b-none">
                                <img
                                    :src="project.image"
                                    :alt="project.title"
                                    class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                />

                            </div>
                            <div class="flex flex-col gap-4 p-6">
                                <h3 class="text-lg font-semibold text-fg">
                                    {{ project.title }}
                                </h3>

                                <p class="text-sm leading-relaxed text-fg-2">
                                    {{ project.description }}
                                </p>

                                <div class="flex flex-wrap gap-2">
                                    <span
                                        v-for="technology in project.technologies"
                                        :key="technology"
                                        class="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary"
                                    >
                                        {{ technology }}
                                    </span>
                                </div>

                                <div class="flex items-center gap-4 pt-1">
                                    <a
                                        :href="project.github"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="flex items-center gap-2 text-sm text-fg-2 transition-colors hover:text-primary"
                                    >
                                        <Icon
                                            name="mdi:github"
                                            class="h-4 w-4"
                                        />

                                        GitHub
                                    </a>

                                    <a
                                        :href="project.demo"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="flex items-center gap-2 text-sm text-fg-2 transition-colors hover:text-primary"
                                    >
                                        <Icon
                                            name="mdi:open-in-new"
                                            class="h-4 w-4"
                                        />

                                        Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { careerItems } from '~/data/career';
import { projects } from '~/data/projects';
</script>