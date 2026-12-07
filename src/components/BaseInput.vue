<template>
	<div :class="`${inputSettings.class}__wrapper`">
		<label v-if="inputSettings.label" :class="`${inputSettings.class}__label`" :for="inputSettings.name">
			{{ inputSettings.label }}
		</label>
		<input :class="inputSettings.class" :id="inputSettings.name" :type="inputSettings.type" :placeholder="inputSettings.placeholder" :min="inputSettings.min" :max="inputSettings.max" :disabled="inputSettings.disabled" v-model="inputValue" />
		<div v-if="$slots['input-icon']" :class="`${inputSettings.class}__icon__wrapper`">
			<slot name="input-icon"></slot>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, type PropType, computed } from 'vue';
interface IBaseInputProps {
	class?: string;
	label?: string;
	value?: string | number;
	type?: string;
	placeholder?: string;
	name?: string;
	min?: number;
	max?: number;
	disabled?: boolean;
}

export default defineComponent({
	components: {},
	emits: ['valueChanged'],
	props: {
		inputSettings: {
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
			set: (value: string | number) => {
				if (typeof value == 'number') {
					checkMinMax(value);
				} else emit('valueChanged', value, props.inputSettings.name);
			},
			get: () => props.inputSettings.value,
		});

		const checkMinMax = (valToCompare: number) => {
			const comparedMinNumber = Number(props.inputSettings.min);
			const comparedMaxNumber = Number(props.inputSettings.max);
			switch (true) {
				case Number.isFinite(comparedMinNumber) && valToCompare < comparedMinNumber:
					emit('valueChanged', comparedMinNumber, props.inputSettings.name);
					break;
				case Number.isFinite(comparedMaxNumber) && valToCompare > comparedMaxNumber:
					emit('valueChanged', comparedMaxNumber, props.inputSettings.name);
					break;
				default:
					emit('valueChanged', valToCompare, props.inputSettings.name);
					break;
			}
		};

		return {
			inputValue,
		};
	},
});
</script>
