import { render } from 'ink-testing-library';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { AnyValueDisplay } from './AnyValueDisplay';

describe('AnyValueDisplay', () => {
    it('renders single string', () => {
        const { lastFrame } = render(<AnyValueDisplay value="Hello World" />);

        expect(lastFrame()).toMatchInlineSnapshot(`"Hello World"`);
    });

    it('renders single number', () => {
        const { lastFrame } = render(<AnyValueDisplay value={42} />);

        expect(lastFrame()).toMatchInlineSnapshot(`"42"`);
    });

    it('renders single boolean true', () => {
        const { lastFrame } = render(<AnyValueDisplay value={true} />);

        expect(lastFrame()).toMatchInlineSnapshot(`"true"`);
    })

    it('renders single boolean false', () => {
        const { lastFrame } = render(<AnyValueDisplay value={false} />);

        expect(lastFrame()).toMatchInlineSnapshot(`"false"`);
    })

    it('renders a simple array', () => {
        const { lastFrame } = render(<AnyValueDisplay value={["one", 2, true]} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "- one
          - 2
          - true"
        `);
    })

    it('renders a simple object', () => {
        const { lastFrame } = render(<AnyValueDisplay value={{ key1: "value1", key2: 2, key3: false }} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "key1: value1
          key2: 2
          key3: false"
        `);
    })

    it('renders nested objects', () => {
        const { lastFrame } = render(<AnyValueDisplay value={{
            level1: { level2: { level3: "value" }, innerKey2: 42 }
        }} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "level1:
            level2:
              level3: value
            innerKey2: 42"
        `);
    })

    it('renders array within object', () => {
        const { lastFrame } = render(<AnyValueDisplay value={{
            items: ["item1", "item2", "item3"], key: "value", obj: { arr: [1, 2, 3] }
        }} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "items:
          - item1
          - item2
          - item3
          key: value
          obj:
            arr:
            - 1
            - 2
            - 3"
        `);
    })

    it('renders nested arrays', () => {
        const { lastFrame } = render(<AnyValueDisplay value={[
            [["a", "b"], [1, 2, 3], [true, false]]
        ]} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "- - - a
              - b
            - - 1
              - 2
              - 3
            - - true
              - false"
        `);
    })

    it('renders nested array within object', () => {
        const { lastFrame } = render(<AnyValueDisplay value={{
            level1: {
                level2: [
                    ["a", "b"]
                ]
            }
        }} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "level1:
            level2:
            - - a
              - b"
        `);
    });

    it('renders object within array', () => {
        const { lastFrame } = render(<AnyValueDisplay value={[
            { key1: "value1", key2: 2 },
            { keyA: true, keyB: null }
        ]} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "- key1: value1
            key2: 2
          - keyA: true
            keyB: null"
        `);
    });

    it('renders array within object within array', () => {
        const { lastFrame } = render(<AnyValueDisplay value={[
            {
                name: "Item1",
                values: [1, 2, 3]
            },
            {
                name: "Item2",
                values: [true, false, null]
            }
        ]} />);

        expect(lastFrame()).toMatchInlineSnapshot(`
          "- name: Item1
            values:
            - 1
            - 2
            - 3
          - name: Item2
            values:
            - true
            - false
            - null"
        `);
    });
});

