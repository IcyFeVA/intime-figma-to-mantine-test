'use client';

import { type ButtonProps, type MantineThemeComponents } from '@mantine/core';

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
};
