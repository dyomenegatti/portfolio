<template>
    <section class="py-16 md:py-24">
        <div class="container px-24 mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div class="flex flex-col justify-start items-start gap-6">
                    <BaseBadge class="px-2 pr-4">
                        <BaseIcon icon="lucide:circle-small" variant="link"/>
                        Disponível para novos projetos
                    </BaseBadge>

                    <div class="text-6xl">Olá, eu sou <span class="font-extrabold font-heading bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Dyovana</span></div>

                    <div class="font-code text-secondary">Software Developer</div>

                    <div class="text-fg-2">
                        Transformo ideias em produtos digitais completos, do backend à interface. 
                        Desenvolvedora Full Stack apaixonada por criar soluções funcionais, intuitivas e bem 
                        construídas, com atenção a cada detalhe.
                    </div>

                    <div class="flex items-center justify-center gap-2">
                        <BaseButton @click="scrollToProjects"> Ver Projetos </BaseButton>
                        <BaseButton variant="ghost" @click="abrirWhatsapp"> Entrar em Contato </BaseButton>
                    </div>

                    <div class="flex items-center justify-center">
                        <BaseIcon
                            v-for="item in contactLinks"
                            :key="item.id"
                            :icon="item.icon"
                            variant="link"
                            @click="openLink(item.url)"
                        />
                        <span class="font-code text-sm text-fg-2">| Casa Branca, SP</span>
                    </div>
                </div>

                <div class="relative flex justify-center lg:justify-end">
                    <div class="relative">
        
                        <div class="h-80 w-72 overflow-hidden rounded-3xl border-4 border-card shadow-[0_24px_64px_rgba(91,78,248,0.15)] md:h-96 md:w-80">
                            <img
                                src="/images/D-3.JPEG"
                                alt="Ana Luiza — Front-End Developer"
                                class="h-full w-full object-cover"
                            />
                        </div>
        
                        <div class="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to from-primary to-secondary opacity-15"></div>
            
                        <div class="absolute -left-12 top-8 flex animate-float items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg">
                            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-2 font-heading text-sm font-bold text-primary">
                                3+
                            </div>
            
                            <div>
                                <p class="font-body text-xs font-semibold text-fg">
                                    Anos de
                                </p>
                
                                <p class="font-body text-xs text-muted">
                                    experiência
                                </p>
                            </div>
                        </div>
            
                        <div
                            class="absolute -right-10 bottom-16 flex animate-float items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg"
                            style="animation-delay: 1.5s"
                        >
                            <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 font-heading text-sm font-bold text-emerald-500">
                                Vue 
                            </div>
            
                            <div>
                                <p class="font-body text-xs font-semibold text-fg">
                                    Stack
                                </p>
                
                                <p class="font-body text-xs text-muted">
                                    principal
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
import { contactLinks } from '~/data/contactLinks';

function openLink(url) {
    window.open(url, '_blank');
}

function abrirWhatsapp() {
  const numero = '19978192679'
  const mensagem = encodeURIComponent('Olá, Dyovana! Vi seu portfólio e entrei em contato porque gostaria de conversar sobre um projeto. Podemos falar?')
  const link = `https://wa.me/${numero}?text=${mensagem}`

  window.open(link, '_blank', 'noopener,noreferrer')
}

function scrollToProjects() {
    document.getElementById('projects')?.scrollIntoView({
        behavior: 'smooth'
    });
}
</script>