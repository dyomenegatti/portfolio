<template>
  <section class="py-16 md:py-24">
    <div class="container px-24 mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div class="flex flex-col justify-start items-start gap-6">
            <BaseBadge class="uppercase py-2 px-4">Contato</BaseBadge>

            <div class="text-3xl font-bold">Vamos construir algo incrível?</div>

            <div class="flex flex-col gap-3">
                <div class="text-fg-2 text-center">
                    Estou disponível para projetos freelance, oportunidades CLT e colaborações criativas. Se você tem uma ideia que precisa ganhar vida na tela, me conta.
                </div>
            </div>

            <div
                v-for="item in contactLinks"
                :key="item.id"
                class="bg-card border border-fg/12 rounded-xl px-4 py-4 flex items-start gap-3 w-full"
            >
                <BaseIcon
                    :icon="item.icon"
                    color="var(--color-primary)"
                    class="shrink-0"
                />
                <div class="flex flex-col min-w-0">
                    <div class="text-fg-2 text-sm truncate">
                        {{ item.label }}
                    </div>
                    <div class="text-fg text-md truncate">
                        {{ item.title }}
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-col items-center justify-center lg:justify-en gap-6">
            <div class="bg-surface border border-fg/12 rounded-xl w-full px-6 py-6">
                <form ref="form" class="flex flex-col gap-5" action="https://formspree.io/f/meajogbr" method="POST" @submit.prevent="submitForm">
                    <div class="flex flex-col gap-2">
                        <label
                            for="name"
                            class="text-sm text-fg-2"
                        >
                            Nome
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            class="w-full rounded-xl bg-card px-4 py-3 text-sm text-fg outline-none"
                            placeholder="Seu nome completo"
                            required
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
                            name="email"
                            type="email"
                            class="w-full rounded-xl bg-card px-4 py-3 text-sm text-fg outline-none"
                            placeholder="seu@email.com"
                            required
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
                            name="message"
                            rows="6"
                            class="w-full rounded-xl bg-card px-4 py-3 text-sm text-fg outline-none"
                            placeholder="Me conte sobre seu projeto..."
                            required
                        ></textarea>
                    </div>

                    <BaseButton
                        type="submit"
                        :disabled="loading"
                    >
                        {{ loading ? 'Enviando...' : 'Enviar mensagem' }}
                    </BaseButton>
                </form>
            </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { contactLinks } from '~/data/contactLinks';

const form = ref(null);
const loading = ref(false);

async function submitForm() {
    if (loading.value) return;

    loading.value = true;

    try {
        const response = await fetch(
            'https://formspree.io/f/meajogbr',
            {
                method: 'POST',
                headers: {
                    Accept: 'application/json'
                },
                body: new FormData(form.value)
            }
        );

        if (!response.ok) {
            throw new Error('Erro ao enviar formulário');
        }

        alert('Mensagem enviada com sucesso! Obrigada pelo contato 💜');

        form.value.reset();
    } catch (error) {
        console.error(error);

        alert(
            'Não foi possível enviar sua mensagem. Tente novamente.'
        );
    } finally {
        loading.value = false;
    }
}
</script>
