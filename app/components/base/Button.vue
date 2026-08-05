<template>
    <div>
        <button
            :type="type"
            :disabled="disabled"
            :class="[
                'flex justify-center items-center font-medium cursor-pointer rounded-full w-auto px-6 py-4',
                'transition duration-300 ease-in-out',
                'hover:scale-105',
                variantClasses[variant],
                sizeClasses[size]
            ]"
            @click="$emit('click')"
        >
            <slot />
        </button>
    </div>
</template>

<script setup>
defineProps({
    variant: {
        type: String,
        default: 'default',
        validator: value => 
            [ 'default',  'outline', 'secondary', 'ghost', 'destructive', 'link' ].includes(value)
    },
    size: {
        type: String,
        default: 'default',
        validator: value =>
            [ 'sm', 'default', 'lg', 'icon'.includes(value) ]
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    type: {
        type: String,
        default: 'button'
    },
});

const variantClasses = {
    default: 'bg-primary text-fg transition-transform duration-200 hover:scale-105',

    outline: 'bg-transparent text-primary border border-primary hover:bg-primary hover:text-fg',

    ghost: 'bg-nav-border/40 text-fg border border-nav-border hover:scale-105',

    link: 'text-fg-2 hover:text-primary hover:scale-105'
}

const sizeClasses = {
    sm: 'h8 px-3 text-sm',
    default: 'h-9 px-4 py-2 text-sm',
    lg: 'h-10 px-6 text-base',
    icon: 'h-9 w-9'
}
</script>