'use client';

import { ActionIconProps, type ButtonProps, type MantineThemeComponents } from '@mantine/core';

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
                        '--button-bd': '1px solid var(--border-default)',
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
            withItemsBorders: false,
        },
        styles: (theme: any) => ({
            root: {
                backgroundColor: 'var(--background-default)',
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
            control: {
                padding: '0 4px',
            },
        }),
    },

    ActionIcon: {
        styles: (theme: any, props: ActionIconProps) => {
            if (props.variant === 'filled') {
                return {
                    root: {
                        '--button-bg': 'var(--background-primary-filled)',
                    },
                };
            }
            return {
                root: {
                    backgroundColor: 'var(--background-default)',
                    border: '1px solid var(--border-default)',
                },
            };
        },
    },
};
