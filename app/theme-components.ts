'use client';

import { type ButtonProps, type SegmentedControlProps, type MantineThemeComponents } from '@mantine/core';

export const components: MantineThemeComponents = {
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
    SegmentedControl: {
        vars: (theme: any, props: SegmentedControlProps) => {
            return {
                root: {
                    '--sc-bg': 'var(--background-default)',
                    '--sc-bd': 'var(--border-default)',
                    '--sc-color': 'var(--text-default)',
                    '--sc-hover': 'var(--background-default-hover)',
                },
            };

        },
    },
};
