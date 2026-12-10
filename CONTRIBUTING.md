# Contributing to Kite

## Running the tests

You need Node 22 or later. There are no dependencies to install.

From the repository root, run:

```sh
make test
```

This runs every `tests/*.test.js` file with Node's built-in test runner. To run only the unit tests, run:

```sh
make unit
```

## Writing tests

Add a `*.test.js` file to `tests/`. The test command picks it up automatically. Use `node:test` and `node:assert`, as `tests/settings.test.js` does.

## Before you open a pull request

Run `make test` and make sure it passes.
