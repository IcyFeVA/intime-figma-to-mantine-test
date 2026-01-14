'use client';

import { createTheme, type MantineColorsTuple, type CSSVariablesResolver, type ButtonProps } from '@mantine/core';

// --- Primitive Color Palettes ---
const primary: MantineColorsTuple = [
    'rgba(34, 139, 230, 0.2)',
    '#dbe4ff',
    '#bac8ff',
    '#91a7ff',
    '#748ffc',
    '#5c7cfa',
    '#4c6ef5',
    '#4263eb',
    '#3b5bdb',
    '#364fc7'
];

const blue: MantineColorsTuple = [
    '#e7f5ff',
    '#d0ebff',
    '#a5d8ff',
    '#74c0fc',
    '#4dabf7',
    '#339af0',
    '#228be6',
    '#1c7ed6',
    '#1971c2',
    '#1864ab'
];

const indigo: MantineColorsTuple = [
    '#edf2ff',
    '#dbe4ff',
    '#bac8ff',
    '#91a7ff',
    '#748ffc',
    '#5c7cfa',
    '#4c6ef5',
    '#4263eb',
    '#3b5bdb',
    '#364fc7'
];

const gray: MantineColorsTuple = [
    '#f8f9fa',
    '#f1f3f5',
    '#e9ecef',
    '#dee2e6',
    '#ced4da',
    '#adb5bd',
    '#868e96',
    '#495057',
    '#343a40',
    '#212529'
];

const dark: MantineColorsTuple = [
    '#f3f6f7',
    '#d9dde0',
    '#c2c5cb',
    '#aaaeb6',
    '#9397a1',
    '#7b808c',
    '#646977',
    '#4c5162',
    '#353a4d',
    '#1d2338'
];

const red: MantineColorsTuple = [
    'rgba(250, 82, 82, 0.15)',
    '#ffe3e3',
    '#ffc9c9',
    '#ffa8a8',
    '#ff8787',
    '#ff6b6b',
    '#fa5252',
    '#f03e3e',
    '#e03131',
    '#c92a2a'
];

const teal: MantineColorsTuple = [
    '#e6fcf5',
    '#c3fae8',
    '#96f2d7',
    '#63e6be',
    '#38d9a9',
    '#20c997',
    '#12b886',
    '#0ca678',
    '#099268',
    '#087f5b'
];

const grape: MantineColorsTuple = [
    '#f8f0fc',
    '#f3d9fa',
    '#eebefa',
    '#e599f7',
    '#da77f2',
    '#cc5de8',
    '#be4bdb',
    '#ae3ec9',
    '#9c36b5',
    '#862e9c'
];

const cyan: MantineColorsTuple = [
    '#e3fafc',
    '#c5f6fa',
    '#99e9f2',
    '#66d9e8',
    '#3bc9db',
    '#22b8cf',
    '#15aabf',
    '#1098ad',
    '#0c8599',
    '#0b7285'
];

const orange: MantineColorsTuple = [
    '#fff4e6',
    '#ffe8cc',
    '#ffd8a8',
    '#ffc078',
    '#ffa94d',
    '#ff922b',
    '#fd7e14',
    '#f76707',
    '#e8590c',
    '#d9480f'
];

const yellow: MantineColorsTuple = [
    '#fff9db',
    '#fff3bf',
    '#ffec99',
    '#ffe066',
    '#ffd43b',
    '#fcc419',
    '#fab005',
    '#f59f00',
    '#f08c00',
    '#e67700'
];

const violet: MantineColorsTuple = [
    '#f3f0ff',
    '#e5dbff',
    '#d0bfff',
    '#b197fc',
    '#9775fa',
    '#845ef7',
    '#7950f2',
    '#7048e8',
    '#6741d9',
    '#5f3dc4'
];

const pink: MantineColorsTuple = [
    '#fff0f6',
    '#ffdeeb',
    '#fcc2d7',
    '#faa2c1',
    '#f783ac',
    '#f06595',
    '#e64980',
    '#d6336c',
    '#c2255c',
    '#a61e4d'
];

// --- Theme Definition ---
export const theme = createTheme({
    primaryColor: 'primary',

    colors: {
        'primary': primary,
        'blue': blue,
        'indigo': indigo,
        'gray': gray,
        'dark': dark,
        'red': red,
        'teal': teal,
        'grape': grape,
        'cyan': cyan,
        'orange': orange,
        'yellow': yellow,
        'violet': violet,
        'pink': pink,
    },

    radius: {
        'lg': '16px',
        'md': '8px',
        'none': '0px',
        'sm': '4px',
        'xl': '24px',
        'xs': '2px',
        'xxl': '32px',
    },

    spacing: {
        '3xs': '4px',
        'lg': '16px',
        'md': '12px',
        'none': '0px',
        'sm': '8px',
        'xl': '24px',
        'xs': '4px',
        'xxl': '32px',
        'xxs': '2px',
    },

    fontSizes: {

    },

    other: {
        // Semantic tokens are mapped to CSS variables below
    },
    components: {
        Button: {
            vars: (theme: any, props: ButtonProps) => {
                if (props.variant === 'default') {
                    return {
                        root: {
                            '--button-bg': 'var(--background-default)',
                            '--button-bd': 'var(--border-default)',
                            '--button-color': 'var(--text-default)',
                            '--button-hover': 'var(--background-default-hover)',
                        },
                    };
                }
                return { root: {} };
            },
        },
    },
});

// --- Semantic Token Resolver (Light/Dark Mode) ---

export const resolver: CSSVariablesResolver = (theme) => ({
    variables: {
        // Variables available in all color schemes (defaulting to light)
        '--background-transparent': 'rgba(255, 255, 255, 0)',
        '--neutral-black': '#000000',
        '--neutral-white': '#ffffff',
    },
    light: {
        '--background-body': '#ffffff',
        '--background-default': '#f6f7f8',
        '--background-default-hover': '#e2e6e9',
        '--background-disabled-default': '#f3f4f6',
        '--background-error-filled': '#fa5252',
        '--background-error-filled-hover': '#f03e3e',
        '--background-error-light': 'rgba(250, 82, 82, 0.1)',
        '--background-error-light-hover': 'rgba(250, 82, 82, 0.12)',
        '--background-framework': '#ffffff',
        '--background-framework-alt': '#ffffff',
        '--background-gray-filled': '#868e96',
        '--background-gray-filled-hover': '#495057',
        '--background-gray-light': 'rgba(134, 142, 150, 0.1)',
        '--background-gray-light-hover': 'rgba(134, 142, 150, 0.12)',
        '--background-indigo-filled': '#4c6ef5',
        '--background-indigo-filled-hover': '#4263eb',
        '--background-indigo-light': 'rgba(76, 110, 245, 0.1)',
        '--background-indigo-light-hover': 'rgba(76, 110, 245, 0.12)',
        '--background-primary-filled': '#4c6ef5',
        '--background-primary-filled-hover': '#4263eb',
        '--background-primary-light': 'rgba(34, 139, 230, 0.1)',
        '--background-primary-light-hover': 'rgba(34, 139, 230, 0.12)',
        '--background-success-filled': '#12b886',
        '--background-success-filled-hover': '#0ca678',
        '--background-success-light': 'rgba(18, 184, 134, 0.1)',
        '--background-success-light-hover': 'rgba(18, 184, 134, 0.12)',
        '--background-warning-filled': '#fab005',
        '--background-warning-filled-hover': '#f59f00',
        '--background-warning-light': 'rgba(250, 176, 5, 0.1)',
        '--background-warning-light-hover': 'rgba(250, 176, 5, 0.12)',
        '--border-default': '#c4d0dd',
        '--border-error-default': '#fa5252',
        '--border-gray-default': '#868e96',
        '--border-indigo-default': '#4c6ef5',
        '--border-primary-default': '#2c3e50',
        '--border-success-default': '#12b886',
        '--border-warning-default': '#fab005',
        '--gray-10': '#f8f9fa',
        '--gray-100': '#212529',
        '--gray-20': '#f1f3f5',
        '--gray-30': '#e9ecef',
        '--gray-40': '#dee2e6',
        '--gray-50': '#ced4da',
        '--gray-60': '#adb5bd',
        '--gray-70': '#868e96',
        '--gray-80': '#495057',
        '--gray-90': '#343a40',
        '--text-default': '#212529',
        '--text-dimmed': '#4a607d',
        '--text-disabled-default': '#5d6e87',
        '--text-error-default': '#fa5252',
        '--text-error-disabled': '#ff8787',
        '--text-gray-default': '#495057',
        '--text-indigo-default': '#4c6ef5',
        '--text-link': '#4c6ef5',
        '--text-placeholder': '#adb5bd',
        '--text-primary-default': '#4c6ef5',
        '--text-success-default': '#12b886',
        '--text-title': '#1a202c',
        '--text-warning-default': '#fab005',
    },
    dark: {
        '--background-body': '#0f1524',
        '--background-default': '#212b41',
        '--background-default-hover': '#1d2338',
        '--background-disabled-default': '#1d2338',
        '--background-error-filled': '#e03131',
        '--background-error-filled-hover': '#c92a2a',
        '--background-error-light': 'rgba(250, 82, 82, 0.15)',
        '--background-error-light-hover': 'rgba(250, 82, 82, 0.2)',
        '--background-framework': '#161f32',
        '--background-framework-alt': '#070c16',
        '--background-gray-filled': '#343a40',
        '--background-gray-filled-hover': '#212529',
        '--background-gray-light': 'rgba(134, 142, 150, 0.15)',
        '--background-gray-light-hover': 'rgba(134, 142, 150, 0.2)',
        '--background-indigo-filled': '#3b5bdb',
        '--background-indigo-filled-hover': '#364fc7',
        '--background-indigo-light': 'rgba(76, 110, 245, 0.15)',
        '--background-indigo-light-hover': 'rgba(34, 139, 230, 0.2)',
        '--background-primary-filled': '#3b5bdb',
        '--background-primary-filled-hover': '#364fc7',
        '--background-primary-light': 'rgba(34, 139, 230, 0.2)',
        '--background-primary-light-hover': 'rgba(34, 139, 230, 0.2)',
        '--background-success-filled': '#099268',
        '--background-success-filled-hover': '#099268',
        '--background-success-light': 'rgba(18, 184, 134, 0.15)',
        '--background-success-light-hover': 'rgba(18, 184, 134, 0.2)',
        '--background-warning-filled': '#f08c00',
        '--background-warning-filled-hover': '#e67700',
        '--background-warning-light': 'rgba(250, 176, 5, 0.15)',
        '--background-warning-light-hover': 'rgba(250, 176, 5, 0.2)',
        '--border-default': '#2d374e',
        '--border-error-default': '#f03e3e',
        '--border-gray-default': '#dee2e6',
        '--border-indigo-default': '#91a7ff',
        '--border-primary-default': '#91a7ff',
        '--border-success-default': '#63e6be',
        '--border-warning-default': '#ffe066',
        '--gray-10': '#212529',
        '--gray-100': '#f8f9fa',
        '--gray-20': '#343a40',
        '--gray-30': '#495057',
        '--gray-40': '#868e96',
        '--gray-50': '#adb5bd',
        '--gray-60': '#ced4da',
        '--gray-70': '#dee2e6',
        '--gray-80': '#e9ecef',
        '--gray-90': '#f1f3f5',
        '--text-default': '#f3f6f7',
        '--text-dimmed': '#c2c5cb',
        '--text-disabled-default': '#4c5162',
        '--text-error-default': '#f03e3e',
        '--text-error-disabled': 'rgba(224, 49, 49, 0.5)',
        '--text-gray-default': '#e9ecef',
        '--text-indigo-default': '#91a7ff',
        '--text-link': '#748ffc',
        '--text-placeholder': '#aaaeb6',
        '--text-primary-default': '#b0bdd4',
        '--text-success-default': '#63e6be',
        '--text-title': '#f3f5f7',
        '--text-warning-default': '#ffe066',
    },
});
