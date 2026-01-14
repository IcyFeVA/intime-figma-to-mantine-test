'use client';

import { type ButtonProps, type SegmentedControlProps, type MantineThemeComponents } from '@mantine/core';

export const components: MantineThemeComponents = {
    Button: {
        defaultProps: {
            color: 'primary',
            variant: 'default',
        },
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
    SegmentedControl: {
        defaultProps: {
            size: 'xs',
        },
        styles: (theme: any) => ({
            root: {
                backgroundColor: 'var(--background-default)',
                border: '1px solid var(--border-default)',
                separatorColor: 'red',
            },
            indicator: {
                backgroundColor: 'var(--background-primary-filled)',
            },
            label: {
                color: 'var(--text-default)',
                '&:hover': {
                    backgroundColor: 'var(--background-default-hover)',
                },
            },

        }),
        // vars: (theme: any, props: ButtonProps) => {
        //     return {
        //         root: {
        //             '--separator-color': 'var(--border-default)',
        //         },
        //     };
        // },
    },
};
