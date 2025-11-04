import { render } from 'ink-testing-library';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { Display } from './Display';

describe('Display', () => {

    describe('inlineArrayItems option disabled', () => {
        it('renders simple values on same line', () => {
            const { lastFrame } = render(<Display value={["one", 2, true]} config={{
                inlineArrayItems: false
            }} />);

            expect(lastFrame()).toMatchInlineSnapshot(`
              "- one
              - 2
              - true"
            `)
        })

        it('renders object values on next line', () => {
            const { lastFrame } = render(<Display value={[{ key: "value" }]} config={{
                inlineArrayItems: false
            }} />);

            expect(lastFrame()).toMatchInlineSnapshot(`
              "-
                key: value"
            `)
        })
    })
});
