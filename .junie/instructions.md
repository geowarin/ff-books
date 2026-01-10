### Project Instructions

This project uses `pnpm` as the package manager.
This is a tanstack start project.

#### Common Commands

- Use `pnpm test` to run tests.
- Use `pnpm lint` to check for linting issues.
- Use `pnpm dlx shadcn@latest add <component>` to add new Shadcn components.

#### Development Workflow

For every task involving code changes, the Agent must follow these steps:

1.  **Code**: Implement the necessary changes, ensuring they align with the project's architecture and existing style. Use proper TypeScript:
    - Avoid `any` at all costs. Use `unknown` or specific interfaces/types.
    - Leverage strict mode features and maintain type safety.
    - Prefer `interface` for object shapes and `type` for unions/aliases.
2.  **Test**: Run existing tests and add new tests if necessary to verify the changes. Use `pnpm test`.
3.  **Lint**: Ensure the code follows the project's linting rules. Use `pnpm lint`.
4.  **Deslop**: Perform a "deslop" phase to review the code and remove unnecessary boilerplate, overly verbose comments, or redundant logic. The output must be clean, concise, and efficient.
