import { render } from 'ink';
import React from 'react';
import { Display } from '../src/components/display/Display';

function main(): void {
    render(<Display value="test" />);
}

main();
