<template>
	<div :class="`${textareaProps.class}__wrapper`">
		<label v-if="textareaProps.label" :class="`${textareaProps.class}__label`" :for="textareaProps.class">
			{{ textareaProps.label }}
		</label>
		<textarea :class="textareaProps.class" :id="textareaProps.class" :placeholder="textareaProps.placeholder" :disabled="textareaProps.disabled" v-model="inputValue" />
	</div>
</template>

<script lang="ts">
import { defineComponent, computed, type PropType } from 'vue';

interface ITextareaProps {
	class: string;
	label?: string;
	value: string | number;
	placeholder: string;
	name: string;
	disabled: boolean;
}

export default defineComponent({
	emits: ['valueChanged'],
	props: {
		textareaProps: {
			type: Object as PropType<ITextareaProps>,
			default: {
				class: 'textarea',
				value: '',
				placeholder: '',
				name: '',
				disabled: false,
			},
		},
	},
	setup(props, { emit }) {
		const inputValue = computed({
			get: () => props.textareaProps.value,
			set: (value) => emit('valueChanged', props.textareaProps.name, value),
		});

		return {
			inputValue,
		};
	},
});
</script>
