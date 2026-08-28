<template>
    <section id="projects" class="py-16 md:py-24">
        <div class="container px-24 mx-auto">
            <div class="grid grid-cols-1 gap-6 items-center">
                <div class="flex flex-col items-center justify-center gap-6">
                    <BaseBadge class="uppercase py-2 px-4">
                        Projetos
                    </BaseBadge>

                    <div class="text-2xl text-fg">
                        O que construí
                    </div>

                    <div class="flex flex-col gap-3">
                        <div class="text-fg-2 text-center">
                            Projetos que mostram como transformo ideias e problemas em software.
                        </div>
                    </div>

                    <div class="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
                        <div
                            v-for="project in projects"
                            :key="project.id"
                            class="rounded-2xl bg-card border border-fg/10"
                        >
                            <div class="flex flex-col gap-4 p-6">
                                <div class="flex items-center justify-between gap-2">
                                    <h3 class="text-lg font-semibold text-fg">
                                        {{ project.title }}
                                    </h3>

                                    <span
                                        v-if="getStatus(project.status).label"
                                        class="rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap"
                                        :class="getStatus(project.status).class"
                                    >
                                        {{ getStatus(project.status).label }}
                                    </span>
                                </div>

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
                                        v-if="project.demo"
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
import { projects } from '~/data/projects';

const statusStyles = {
    'done': {
        label: 'Finalizado',
        class: 'bg-green-500/15 text-green-400'
    },
    'in-progress': {
        label: 'Em desenvolvimento',
        class: 'bg-amber-500/15 text-amber-400'
    }
};

function getStatus(status) {
    return statusStyles[status] ?? { label: '', class: '' };
}
</script>