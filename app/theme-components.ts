'use client';

import { type ButtonProps, type MantineThemeComponents } from '@mantine/core';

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
        }),
    },
};
