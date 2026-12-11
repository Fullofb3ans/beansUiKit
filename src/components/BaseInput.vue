<template>
	<div :class="`${inputProps.class}__wrapper`">
		<label v-if="inputProps.label" :class="`${inputProps.class}__label`" :for="inputProps.name">
			{{ inputProps.label }}
		</label>
		<input :class="inputProps.class" :id="inputProps.name" :type="inputProps.type ?? 'text'" :placeholder="inputProps.placeholder" :min="inputProps.min" :max="inputProps.max" :disabled="inputProps.disabled" v-model="inputValue" />
		<div v-if="$slots['input-icon']" :class="`${inputProps.class}__icon__wrapper`">
			<slot name="input-icon"></slot>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, type PropType, computed } from 'vue';
interface IBaseInputProps {
	class: string;
	label?: string;
	value: string | number;
	type?: string;
	placeholder: string;
	name: string;
	min?: number;
	max?: number;
	disabled?: boolean;
}

export default defineComponent({
	emits: ['valueChanged'],
	props: {
		inputProps: {
			type: Object as PropType<IBaseInputProps>,
			default: {
				class: 'input',
				value: null,
				type: 'text',
				placeholder: '',
				name: '',
				disabled: false,
			},
		},
	},
	setup(props, { emit }) {
		const inputValue = computed({
			get: () => props.inputProps.value,
			set: (value: string | number) => {
				if (typeof value == 'number') {
					checkMinMax(value);
				} else emit('valueChanged', props.inputProps.name, value);
			},
		});

		const checkMinMax = (valToCompare: number) => {
			const comparedMinNumber = Number(props.inputProps.min);
			const comparedMaxNumber = Number(props.inputProps.max);
			switch (true) {
				case Number.isFinite(comparedMinNumber) && valToCompare < comparedMinNumber:
					emit('valueChanged', props.inputProps.name, comparedMinNumber);
					break;
				case Number.isFinite(comparedMaxNumber) && valToCompare > comparedMaxNumber:
					emit('valueChanged', props.inputProps.name, comparedMaxNumber);
					break;
				default:
					emit('valueChanged', props.inputProps.name, valToCompare);
					break;
			}
		};

		return {
			inputValue,
		};
	},
});
</script>
