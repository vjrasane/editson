#!/usr/bin/env node

import { render } from 'ink';
import { App } from '../src/components/App';
import React from 'react';

/**
 * CLI entry point for editson
 */


function main(): void {
    render(<App message="test" />);
}

main();
