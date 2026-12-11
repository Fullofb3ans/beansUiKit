<template>
	<div :class="`${buttonProps.class}__wrapper`">
		<div v-if="buttonProps.label" :class="`${buttonProps.class}__label`">
			{{ buttonProps.label }}
		</div>
		<button :class="`${buttonProps.class}`" :disabled="buttonProps.disabled" :type="'button'" @click="$emit('clicked')">
			<slot></slot>
		</button>
	</div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';

interface IButtonProps {
	class: string;
	label?: string;
	disabled?: boolean;
}

export default defineComponent({
	emits: ['clicked'],
	props: {
		buttonProps: {
			type: Object as PropType<IButtonProps>,
			default: {
				class: 'button',
				disabled: false,
			},
		},
	},
});
</script>
