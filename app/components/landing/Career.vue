<template>
    <section class="py-16 md:py-24">
        <div class="container px-10 mx-auto">
            <div class="grid grid-cols-1 gap-12 items-center">

                <div class="flex flex-col items-center justify-center gap-6">
                    <BaseBadge class="uppercase">
                        Carreira
                    </BaseBadge>

                    <div class="text-2xl text-fg">
                        Experiência Profissional
                    </div>

                    <div class="flex flex-col gap-3">
                        <div class="text-fg-2 text-center">
                            Uma trajetória construída com aprendizado contínuo,
                            projetos desafiadores e times incríveis.
                        </div>
                    </div>

                    <div class="relative border-l border-fg/10 ml-1.5">

                        <div
                            v-for="item in careerItems"
                            :key="item.id"
                            class="relative pl-8 pb-12 last:pb-0"
                        >
                            <div
                                class="
                                    absolute
                                    left-0
                                    top-1.5
                                    -translate-x-1/2
                                    w-3
                                    h-3
                                    rounded-full
                                    bg-primary
                                    ring-4
                                    ring-ink-800
                                "
                            ></div>

                            <div class="flex flex-col gap-2">
                                <span class="text-sm font-medium text-primary">
                                    {{ item.date }}
                                </span>

                                <h3 class="text-lg font-semibold text-fg">
                                    {{ item.title }}
                                </h3>

                                <span class="text-sm text-fg-2">
                                    {{ item.subtitle }}
                                </span>

                                <ul class="mt-3 flex flex-col gap-2">
                                    <li
                                        v-for="experience in item.experience"
                                        :key="experience.id"
                                        class="flex items-start gap-2 text-sm text-fg-2"
                                    >
                                        <span class="text-primary mt-1">
                                            •
                                        </span>

                                        <span>
                                            {{ experience.label }}
                                        </span>
                                    </li>
                                </ul>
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
</script>