<template>
    <nav class="sticky top-0 z-50 bg-ink-900 w-full flex justify-between items-center px-4 md:px-8 py-4 shadow-lg">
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
            <BaseButton @click="abrirWhatsapp">
                Fale comigo
                <Icon name="mdi:arrow-right"/>
            </BaseButton>
        </div>
    </nav> 
</template>

<script setup>
import { navigationLinks } from '~/data/navigationLinks';

function abrirWhatsapp() {
  const numero = '19978192679'
  const mensagem = encodeURIComponent('Olá.')
  const link = `https://wa.me/${numero}?text=${mensagem}`

  window.open(link, '_blank', 'noopener,noreferrer')
}
</script>