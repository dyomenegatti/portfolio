<template>
  <section class="py-16 md:py-24 bg-ink-800">
    <div class="container px-10 mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="flex flex-col justify-start items-start gap-6">
            <div class="relative">
              <div class="space-y-6 rounded-3xl border border-border p-8 shadow-sm">
                <div class="flex items-center gap-2">
                    <div class="h-3 w-3 rounded-full bg-red-400" />
                    <div class="h-3 w-3 rounded-full bg-yellow-400" />
                    <div class="h-3 w-3 rounded-full bg-green-400" />

                    <span class="ml-3 font-code text-xs text-muted-2">
                      about.tsx
                    </span>
                </div>

                <div class="space-y-1.5 font-code text-sm text-muted">
                  <p>
                    <span class="text-purple-500">const</span>
                    <span class="text-primary"> developer</span>
                    = {
                  </p>

                  <p class="pl-4">
                    name:
                    <span class="text-emerald-500">"Dyovana Menegatti"</span>,
                  </p>

                  <p class="pl-4">
                    location:
                    <span class="text-emerald-500">"Brasil"</span>,
                  </p>

                  <p class="pl-4">
                    focus:
                    <span class="text-emerald-500">"Frontend Development"</span>,
                  </p>

                  <p class="pl-4">
                    passion:
                    <span class="text-emerald-500">"interfaces que encantam"</span>,
                  </p>

                  <p>
                    }
                  </p>
                </div>

                <div
                  class="grid grid-cols-3 gap-4 border-t border-border pt-2"
                >
                  <div
                    v-for="stat in stats"
                    :key="stat.label"
                    class="text-center"
                  >
                    <p class="gradient-text font-heading text-2xl font-bold">
                      {{ stat.value }}
                    </p>

                    <p class="font-body text-xs text-muted-2">
                      {{ stat.label }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
        </div>

        <div class="flex flex-col items-center justify-center lg:justify-en gap-6">
          <BaseBadge class="uppercase">Sobre mim</BaseBadge>

          <div class="text-2xl">De curiosidade a código</div>

          <div class="flex flex-col gap-3">
            <div class="text-fg-2">
              Minha jornada na tecnologia começou por pura curiosidade - eu queria entender como sites funcionavam por dentro.
              O que era pra ser um hobbie virou uma paixão que hoje é minha profissão.
            </div>
            <div class="text-fg-2">
              Me especializei em Front-end porque acredito que a interface é onde a tecnologia encontra as pessoas. É ali, nos pixels,
              nas animações e nas interações, que um produto pode emocionar ou frustrar um usuário. E eu escolho emocionar.
            </div>
            <div class="text-fg-2">
              Trabalho com Vue.js, Nuxt, React e TypeScript no dia a dia, sempre com foco em performance, acessibilidade e código limpo.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  {
    value: '3+',
    label: 'Anos exp.',
  },
  {
    value: 'Vue',
    label: 'Stack',
  },
  {
    value: '∞',
    label: 'Curiosidade',
  },
]
</script>
