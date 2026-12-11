<template>
	<div>
		<BaseInput :inputProps="inputProps" @valueChanged="(_name, value) => console.log(value)">
			<template v-slot:input-icon></template>
		</BaseInput>

		<BaseButton :buttonProps="buttonProps" @clicked="console.log('clicked')"> testTitle </BaseButton>

		<BaseSelect :selectProps="selectProps" @valueChanged="(_name: string, val: unknown) => console.log(val)">
			<template v-slot:label-icon> </template>
			<template v-slot:select-icon> </template>
			<template v-slot:error-icon> </template>
		</BaseSelect>

		<BaseTextarea :textareaProps="textareaProps" @valueChanged="(_name, value: string) => console.log(value)" />

		<BaseCheckbox :checkboxProps="{ class: 'checkbox-class', name: 'test', label: 'label', value: true }" @valueChanged="(name, value) => console.log(name, value)" />

		<BaseRadio v-for="item in [1, 2, 3]" :key="item + 'r'" :radio-props="{ class: 'radio', label: 'label' + item, value: item, name: 'testRadio', disabled: false }" @valueChanged="(name, val) => console.log(name, val)" />
	</div>
</template>

<script lang="ts">
import BaseButton from './components/BaseButton.vue';
import BaseCheckbox from './components/BaseCheckbox.vue';
import BaseInput from './components/BaseInput.vue';
import BaseRadio from './components/BaseRadio.vue';
import BaseSelect from './components/BaseSelect.vue';
import BaseTextarea from './components/BaseTextarea.vue';
import { defineComponent } from 'vue';

export default defineComponent({
	components: {
		BaseButton,
		BaseCheckbox,
		BaseInput,
		BaseRadio,
		BaseSelect,
		BaseTextarea,
	},
	setup() {
		const selectProps = {
			class: 'select',
			label: 'selectLabel',
			markedOptions: ['test1'],
			error: 'testError',
			disabled: false,
			placeholder: 'Выберите значение',
			value: '',
			name: 'baseSelect',
			options: ['test1', 'test2', 'test3'],
		};

		const inputProps = {
			class: 'testInput',
			label: 'testLabel',
			type: 'testText',
			value: 'test',
			placeholder: 'Введите значение',
			name: 'testInput',
		};

		const textareaProps = {
			class: 'testClass',
			label: 'testLabel',
			value: 'testValue',
			placeholder: 'testPlaceholder',
			name: 'testName',
			disabled: false,
		};

		const buttonProps = {
			label: 'testLabel',
			class: 'button',
		};

		return {
			inputProps,
			selectProps,
			textareaProps,
			buttonProps,
		};
	},
});
</script>
