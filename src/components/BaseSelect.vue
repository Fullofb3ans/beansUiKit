<template>
	<div :class="`${selectProps.class}__wrapper`">
		<label v-if="selectProps.label" :class="`${selectProps.class}__label__wrapper`" :for="selectProps.name">
			<span :class="`${selectProps.class}__label`">
				{{ selectProps.label }}
			</span>
			<div v-if="$slots['label-icon']" :class="`${selectProps.class}__label__icon__wrapper`">
				<slot name="label-icon"></slot>
			</div>
		</label>
		<div :class="`${selectProps.class}__inner`">
			<select :class="`${selectProps.class}`" :disabled="selectProps.disabled" :name="selectProps.name" v-model="selectValue">
				<option :class="`${selectProps.class}__placeholder`" v-if="selectProps.placeholder" disabled="true" value="">
					{{ selectProps.placeholder }}
				</option>
				<option v-for="(option, index) in selectProps.options" :key="index" :value="option && typeof option == 'object' && 'value' in option ? option.value : option" :class="`${selectProps.class}__option`">
					{{ option && typeof option == 'object' && 'label' in option ? option.label : option && typeof option == 'object' && 'value' in option ? option.value : option }}
				</option>
			</select>
			<div v-if="$slots['select-icon']" :class="`${selectProps.class}__icon__wrapper`">
				<slot name="select-icon"></slot>
			</div>
		</div>
		<div v-if="selectProps.error" :class="`${selectProps.class}__error__wrapper`">
			<span :class="`${selectProps.class}__error`">
				{{ selectProps.error }}
			</span>
			<div v-if="$slots['error-icon']" :class="`${selectProps.class}__error__icon__wrapper`">
				<slot name="error-icon"></slot>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, computed, type Component, type PropType } from 'vue';

interface BaseSelectProps {
	name: string;
	class: string;
	label?: string;
	value: string | number;
	placeholder?: string;
	disabled?: boolean;
	error?: string;
	labelIcon?: Component;
	selectIcon?: Component;
	errorIcon?: Component;
	options: unknown[];
}

export default defineComponent({
	emits: ['valueChanged'],
	props: {
		selectProps: {
			type: Object as PropType<BaseSelectProps>,
			default: {
				class: 'select',
				name: 'baseSelect',
				options: [],
				placeholder: 'Выберите значение',
				disabled: false,
			},
		},
	},
	setup(props, { emit }) {
		const selectValue = computed({
			get: () => props.selectProps.value ?? '',
			set: (value: string) => {
				emit('valueChanged', props.selectProps.name, value);
			},
		});

		return {
			selectValue,
		};
	},
});
</script>
