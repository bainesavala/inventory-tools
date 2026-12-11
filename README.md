# inventory-tools

Small Node helpers for tracking stock levels.

## Requirements

- Node.js 20 or newer

## Run the tests

    npm test

## Usage

    const { totalUnits, lowStock } = require('./src/stock');

## Functions

- `totalUnits(items)` adds up all item quantities
- `lowStock(items, threshold = 5)` lists names at or below the threshold
