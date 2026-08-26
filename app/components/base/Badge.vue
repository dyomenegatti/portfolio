<template>
    <span
        :class="[
            'flex items-center text-sm',
            variantClasses[variant]
        ]"
    >
        <slot />
    </span>
</template>

<script setup>
defineProps({
    variant: {
        type: String,
        default: 'primary',
        validator: value => 
            [ 'primary', 'secondary', 'ghost' ].includes(value)
    },
});

const variantClasses = {
  primary: 'bg-surface text-primary rounded-full',
  outlined: 'py-4 px-4 rounded-xl bg-surface-2/50'
}
</script>