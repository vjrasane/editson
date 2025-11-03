#!/usr/bin/env node

import React from 'react';
import { render } from 'ink';
import { App } from './components/App';

/**
 * CLI entry point for editson
 */


function main(): void {
  render(<App message="Hello World" />);
}

main();
