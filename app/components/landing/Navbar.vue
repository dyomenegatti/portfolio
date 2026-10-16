<template>
    <nav class="sticky top-0 z-50 bg-bg w-full flex justify-between items-center px-4 md:px-8 py-4 shadow-lg border-b border-fg-2/10">
        <div class="flex items-center gap-2">
            <a href="#" class="font-display font-bold text-lg">
                dyo<span class="text-primary">.</span>dev
            </a>
        </div>

        <div class="hidden lg:flex items-center gap-5 font-medium">
            <NuxtLink
                v-for="item in navigationLinks"
                :key="item.id"
                :to="item.href"
                class="text-fg-2 transition-transform duration-200 hover:scale-105 h-9 px-4 py-2 text-sm"
            >
                {{ item.label }}
            </NuxtLink>
        </div>

        <div class="flex items-center gap-3">
            <a :href="mailtoLink" class="inline-flex">
                <BaseButton variant="ghost">
                    Fale comigo
                    <Icon name="mdi:arrow-right"/>
                </BaseButton>
            </a>
        </div>
    </nav> 
</template>

<script setup>
import { navigationLinks } from '~/data/navigationLinks';

const email = 'dyomenegattidm@gmail.com';
const subject = encodeURIComponent('Contato pelo portfólio');
const body = encodeURIComponent('Olá, Dyovana! Vi seu portfólio e gostaria de conversar sobre...');
const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
</script>