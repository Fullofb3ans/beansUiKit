<template>
	<div :class="`${radioProps.class}__wrapper`">
		<label v-if="radioProps.label" :class="`${radioProps.class}__label`" :for="String(radioProps.value)">
			{{ radioProps.label }}
		</label>
		<input :class="radioProps.class" :id="String(radioProps.value)" :name="radioProps.name" type="radio" v-model="inputValue" :disabled="radioProps.disabled" />
	</div>
</template>

<script lang="ts">
import { defineComponent, computed, type PropType } from 'vue';

interface IBaseRadioProps {
	class: string;
	label?: string;
	value: string | number;
	name: string;
	disabled?: boolean;
}

export default defineComponent({
	emits: ['valueChanged'],
	props: {
		radioProps: {
			type: Object as PropType<IBaseRadioProps>,
			default: {
				class: 'radio',
				label: 'radioLabel',
				value: '',
				name: 'name',
				disabled: false,
			},
		},
	},
	setup(props, { emit }) {
		const inputValue = computed({
			get: () => props.radioProps.value,
			set: () => emit('valueChanged', props.radioProps.name, props.radioProps.value),
		});

		return {
			inputValue,
		};
	},
});
</script>
