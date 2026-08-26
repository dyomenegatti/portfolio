<template>
  <section id="about" class="py-16 md:py-24">
    <div class="container px-24 mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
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
                    <span class="text-emerald-500">"Full Stack Development"</span>,
                  </p>

                  <p class="pl-4">
                    frontend:
                    <span class="text-emerald-500">["Vue.js", "React", "TypeScript"]</span>,
                  </p>

                  <p class="pl-4">
                    backend:
                    <span class="text-emerald-500">["Laravel", "PHP", "PostgreSQL"]</span>,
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
          <BaseBadge class="uppercase py-2 px-4">Sobre mim</BaseBadge>

          <div class="text-2xl">De curiosidade a código</div>

          <div class="flex flex-col gap-3">
            <div class="text-fg-2">
              Minha jornada na tecnologia começou por curiosidade: eu queria entender como os sistemas funcionavam por trás das interfaces. O que começou como um hobby se transformou em uma profissão e, principalmente, em uma vontade constante de aprender e construir soluções melhores.
            </div>
            <div class="text-fg-2">
              Hoje, atuo como Software Engineer com foco em desenvolvimento Full Stack, construindo aplicações web desde a interface até o backend. Tenho experiência com Vue.js, React, TypeScript, Laravel, PHP e PostgreSQL, trabalhando com APIs REST, autenticação, regras de negócio e integração entre diferentes camadas da aplicação.
            </div>
            <div class="text-fg-2">
              Gosto de entender o problema como um todo: da experiência do usuário à arquitetura, das regras de negócio à implementação. Para mim, desenvolver software não é apenas construir uma interface ou fazer uma funcionalidade funcionar, mas entender como todas as partes se conectam para criar uma solução consistente.
            </div>
            <div class="text-fg-2">
              Acredito que bons softwares precisam ser bem estruturados, acessíveis, performáticos e fáceis de evoluir. É esse equilíbrio entre tecnologia, produto e experiência que busco levar para tudo o que construo.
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
    value: 'Full',
    label: 'Stack',
  },
  {
    value: '∞',
    label: 'Curiosidade',
  },
]
</script>
