<template>
  <section class="py-16 md:py-24 bg-ink-800">
    <div class="container px-10 mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="flex flex-col justify-start items-start gap-6">
            <BaseBadge class="uppercase">Contato</BaseBadge>

            <div class="text-3xl">Vamos construir algo incrível?</div>

            <div class="flex flex-col gap-3">
                <div class="text-fg-2 text-center">
                    Estou disponível para projetos freelance, oportunidades CLT e colaborações criativas. Se você tem uma ideia que precisa ganhar vida na tela, me conta.
                </div>
            </div>

            <div
                v-for="item in contact"
                :key="item.id"
                class="bg-card border border-fg/12 rounded-xl px-4 py-4 flex items-start gap-3 w-full"
            >
                <Icon :name="item.icon" class="text-primary bg-primary/50 rounded-xl"/>
                <div class="flex flex-col">
                    <div class="text-fg-2 text-sm">
                        {{ item.label }}
                    </div>
                    <div class="text-fg text-md">
                        {{ item.title }}
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-col items-center justify-center lg:justify-en gap-6">
          <div class="text-2xl">Outras competências</div>

            <div class="bg-surface border border-fg/12 rounded-xl w-full px-6 py-6">
                <form class="flex flex-col gap-5">
                    <div class="flex flex-col gap-2">
                        <label
                            for="name"
                            class="text-sm text-fg-2"
                        >
                            Nome
                        </label>

                        <input
                            id="name"
                            type="text"
                            class="w-full rounded-xl bg-card px-4 py-3 text-sm text-fg outline-none"
                            placeholder="Seu nome completo"
                        />
                    </div>

                    <div class="flex flex-col gap-2">
                        <label
                            for="email"
                            class="text-sm text-fg-2"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            class="w-full rounded-xl bg-card px-4 py-3 text-sm text-fg outline-none"
                            placeholder="seu@email.com"
                        />
                    </div>

                    <div class="flex flex-col gap-2">
                        <label
                            for="message"
                            class="text-sm text-fg-2"
                        >
                            Mensagem
                        </label>

                        <textarea
                            id="message"
                            rows="6"
                            class="w-full rounded-xl bg-card px-4 py-3 text-sm text-fg outline-none"
                            placeholder="Me conte sobre seu projeto..."
                        ></textarea>
                    </div>

                    <BaseButton type="submit">
                        Enviar mensagem
                    </BaseButton>
                </form>
            </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { contact } from '~/data/contact';
</script>
