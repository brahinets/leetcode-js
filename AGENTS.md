# Agents Guidelines

## Code Style

- Place export statements at the top of the file, immediately after imports and before any function or type definitions
- Order functions so that callers appear before the functions they call — the exported/top-level entry point goes first, and helpers follow in the order they are first invoked (Clean Code stepdown rule)
- Always specify explicit data types for variables, parameters, and return values - never rely on type inference
- Always specify generic type arguments explicitly on constructor calls and generic function invocations — never rely on inference from the left-hand side annotation (e.g. use `new Map<string, number>()` not `new Map()`)
- Do not use semicolons at the end of statements
- Always use curly braces for all control flow statements, including single-line `if`, `else`, `for`, `while`, and similar blocks
- Never use abbreviations in variable names, function names, class names, or comments - always use full, descriptive words (for example, `message` instead of `msg`, `request` instead of `req`, `response` instead of `res`, `error` instead of `err`, `configuration` instead of `config`, `parameter` instead of `param`, `document` instead of `doc`, `application` instead of `app`, `button` instead of `btn`, `temporary` instead of `tmp`, `index` instead of `idx`, `number` instead of `num`, `information` instead of `info`, `callback` instead of `cb`)

## TypeScript Conventions

- Use `interface` for object shapes and `type` for unions and intersections
- Prefer `const` over `let` - never use `var`
- Use `readonly` where mutation is not intended
- Use `enum` sparingly - prefer union types for string literals
- Always define return types on functions and methods explicitly
- Use `unknown` instead of `any` wherever possible, but prefer types

## Formatting

- Use 4-space indentation
- Use single quotes for strings
- Place opening curly braces on the same line as the statement
- Always add an empty line after the closing brace of a control flow statement (`if`, `else`, `for`, `while`, etc.), unless the closing brace is immediately followed by another closing brace

## Naming

- Use `camelCase` for variables and functions
- Use `PascalCase` for classes, interfaces, types, and enums
- Use `UPPER_SNAKE_CASE` for constants
- Prefix boolean variables with `is`, `has`, `should`, or `can`

## Project Structure

- Group files by solution id domain
- Always add readme file to solution. Register solution in root readme file too. The README's first line must be a heading `# <number>. <title>` copied exactly from the solution folder name (e.g. folder `3732. Maximum Product of Three Elements After One Replacement` → heading `# 3732. Maximum Product of Three Elements After One Replacement`). Never omit the problem number or reword the title
- Place utility functions in a dedicated `common` directory
- Keep each file and function focused on a single responsibility
- Always prefer importing and reusing existing utilities from the `common` directory rather than reimplementing them inline. Before writing any helper, read the relevant file in `common/` — it contains modules for arrays, lists, trees, graphs, maps, and strings, plus data structures (`DisjointSetUnion`, `PriorityQueue`, `Graph`)

## Error Handling

- Use typed custom error classes that extend `Error`
- Never silently swallow errors - log or rethrow with context

## Imports

- Use path aliases defined in `tsconfig.json` for internal imports

## Testing

- All code style rules (explicit types, naming, formatting) apply equally to test files
- Name test files with the `.test.ts` suffix
- Write descriptive test names that explain the expected behavior
- Follow the Arrange–Act–Assert pattern
- Always place the matcher on a new line from the `expect()` call — `.toBe(...)`, `.toEqual(...)`, etc. must start on the line after `expect(...)`
- Name test cases to represent tested case, not data
- Do not start test names with "returns" — describe the scenario or condition instead (e.g. `'single element'`, `'no mirror pairs'`, `'palindrome mirrors itself forming a pair'`)

## CVS

- Never add yourself as co-author. All commits must be on behalf of developer
- Commit only staged changes
- Commit message must represent problem solved but not summary of modified files
- Git commits for solutions must follow pattern '#{issue number} {issue name}' for example: '#160 Intersection of Two Linked Lists'
