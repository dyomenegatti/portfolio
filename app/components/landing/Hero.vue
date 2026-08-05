<template>
    <section class="py-16 md:py-24 bg-ink-800">
        <div class="container px-10 mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div class="flex flex-col justify-start items-start gap-6">
                    <BaseBadge>
                        <BaseIcon icon="lucide:circle-small" class="text-green-400" variant="link"/>
                        Disponível para novos projetos
                    </BaseBadge>

                    <div class="text-6xl">Olá, eu sou <span class="font-extrabold font-heading bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Dyovana</span></div>

                    <div class="font-code text-secondary">Software Developer</div>

                    <div class="text-fg-2">
                        Transformo ideias em interfaces que as pessoas adoravem usar. 
                        Especialista em Vue.js, React e design de sistemas - criando experiências digitais com precisão e cuidado.
                    </div>

                    <div class="flex items-center justify-center gap-2">
                        <BaseButton> Ver Projetos </BaseButton>
                        <BaseButton variant="ghost"> Entrar em Contato </BaseButton>
                    </div>

                    <div class="flex items-center justify-center">
                        <BaseIcon icon="lucide:github" variant="link"/>
                        <BaseIcon icon="lucide:linkedin" variant="link"/>
                        <BaseIcon icon="lucide:mail" variant="link"/>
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
        
                        <div class="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-primary to-secondary opacity-15"></div>
            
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
