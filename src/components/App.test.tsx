import { describe, it, expect } from 'vitest';
import { render } from 'ink-testing-library';
import React from 'react';
import { App } from './App.js';

describe('App', () => {
    it('renders message with border', () => {
        const { lastFrame } = render(<App message="Hello World" />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "╭──────────────────────────────────────────────────────────────────────────────────────────────────╮
          │Hello World                                                                                       │
          ╰──────────────────────────────────────────────────────────────────────────────────────────────────╯"
        `);
    });

    it('renders custom message', () => {
        const { lastFrame } = render(<App message="Custom Message" />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "╭──────────────────────────────────────────────────────────────────────────────────────────────────╮
          │Custom Message                                                                                    │
          ╰──────────────────────────────────────────────────────────────────────────────────────────────────╯"
        `);
    });
});
