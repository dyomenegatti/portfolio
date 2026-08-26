<template>
    <section id="education" class="py-16 md:py-24">
        <div class="container px-6 lg:px-24 mx-auto space-y-14">
            <div class="flex flex-col items-center gap-6">
                <BaseBadge class="uppercase py-2 px-4">
                    Formação & Idiomas
                </BaseBadge>

                <h2 class="text-2xl">
                    Educação e Línguas
                </h2>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div class="space-y-4">
                    <h3 class="text-xs font-semibold uppercase tracking-widest text-primary">
                        Formação Acadêmica
                    </h3>

                    <div class="rounded-2xl p-6 space-y-4 bg-surface border border-border">
                        <div class="flex items-start gap-4">
                            <div
                                class="w-12 h-12 rounded-xl flex items-center justify-center
                                text-primary text-xl font-bold flex-shrink-0 bg-surface-2"
                            >
                                ◎
                            </div>

                            <div class="space-y-1">
                                <p class="font-semibold">
                                    Engenharia da Computação
                                </p>

                                <p class="text-sm font-medium text-primary">
                                    UNIFAE — Centro Universitário das Faculdades Associadas de Ensino
                                </p>

                                <p class="text-xs font-mono text-primary">
                                    - 2020
                                </p>

                                <p class="text-sm leading-relaxed text-fg-2 pt-1">
                                    Bacharelado em Engenharia da Computação, com formação
                                    em desenvolvimento de software, algoritmos, arquitetura
                                    de sistemas, redes e engenharia de software.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="space-y-4">
                    <h3 class="text-xs font-semibold uppercase tracking-widest text-primary">
                        Idiomas
                    </h3>

                    <div class="space-y-3">
                        <div
                            v-for="item in languages"
                            :key="item.id"
                            class="rounded-2xl p-5 space-y-3 bg-surface border border-border"
                        >
                            <div class="flex items-center justify-between">

                                <div class="flex items-center gap-3">
                                    <span class="text-xl">
                                        {{ item.flag }}
                                    </span>

                                    <div>
                                        <p class="text-sm font-semibold">
                                            {{ item.title }}
                                        </p>

                                        <p class="text-xs text-fg-2">
                                            {{ item.subtitle }}
                                        </p>
                                    </div>
                                </div>

                                <span class="text-xs font-mono text-primary">
                                    {{ item.percentage }}%
                                </span>

                            </div>

                            <div class="h-1.5 rounded-full overflow-hidden bg-background">
                                <div
                                    class="h-full rounded-full bg-primary"
                                    :style="{ width: `${item.percentage}%` }"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { languages } from '~/data/languages';
</script>