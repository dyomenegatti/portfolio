<template>
    <div
        :class="[
            'w-10 h-10 rounded-2xl flex items-center justify-center border border-border transition hover:scale-105',
            variantClasses[variant]
        ]"
        :style="{ color }"
        :title="name"
    >
        <Icon
            v-if="icon"
            :name="icon"
            class="cursor-pointer"
        />

        <img
            v-else-if="image"
            :src="image"
            alt=""
            class="w-6 h-6 object-contain"
        />

        <div
            v-else-if="$slots.default"
            class="w-7 h-7"
        >
            <slot />
        </div>
    </div>
</template>

<script setup>
defineProps({
    name: {
        type: String,
        default: null
    },
    color: {
        type: String,
        default: 'currentColor'
    },
    icon: {
        type: String,
        default: null
    },
    image: {
        type: String,
        default: null
    },
    variant: {
        type: String,
        default: 'primary',
        validator: (v) => ['primary', 'outlined', 'link'].includes(v)
    },
})

const variantClasses = {
    primary: 'bg-fg/10',
    outlined: 'bg-transparent',
    link: 'bg-transparent border-none'
}
</script>