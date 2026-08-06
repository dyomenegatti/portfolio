<template>
  <footer class="border-t border-fg-2/10 py-4">
    <div class="container px-10 mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div class="flex items-center gap-2">
                <a href="#" class="font-display font-bold text-lg">
                    dyo<span class="text-primary">.</span>dev
                </a>
            </div>

            <div>
                <p class="text-sm text-fg-2">&copy; <span id="copyright-year"></span> Dyovana Menegatti. Todos os direitos reservados.</p>
            </div>

            <div>
                <div class="flex items-center justify-center">
                    <BaseIcon
                        v-for="item in contactLinks"
                        :key="item.id"
                        :icon="item.icon"
                        variant="link"
                        @click="openLink(item.url)"
                    />
                </div>
            </div>
        </div>
    </div>
  </footer>
</template>

<script setup>
import { contactLinks } from '~/data/contactLinks';

function openLink(url) {
    window.open(url, '_blank');
}
</script>