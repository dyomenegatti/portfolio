<template>
    <span
        :class="[
            'flex items-center rounded-full text-sm px-4 py-1',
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
  primary: 'bg-surface text-primary',
  outlined: 'border border-gray-300'
}
</script>