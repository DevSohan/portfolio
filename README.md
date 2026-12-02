# Portfolio workspace

This pnpm workspace uses Turborepo. The Next.js portfolio lives in `apps/profolio-v1`.

```bash
pnpm install
pnpm dev
```

Open http://localhost:8000. Run `pnpm build` to build the workspace and `pnpm lint` to lint it. To run a command for the app directly, use `pnpm --filter profolio-v1 <command>`.

`packages/base-components` contains unstyled behavior and Base UI primitives. `packages/profolio-v1-style` contains the current portfolio components and their presentation; future designs can use the base package independently. The app scans the style package for Tailwind classes. Public images and global CSS remain in the app.

The new portfolio is in `apps/v2`. Run `pnpm --filter v2 dev` and open http://localhost:3000. It uses `@portfolio/sketch-components`; run `pnpm --filter @portfolio/sketch-components storybook` to explore its shared primitives.

The v2 portfolio sections receive their content through props from `apps/v2/app/page.tsx`. Edit `apps/v2/data/content.ts` for page copy and links, or the JSON files in that directory for work, projects, and skills. Run `pnpm --filter v2 storybook` to view the v2 components on port 6007.

Deployment setup and rollback instructions for the v2 Docker image are in [deploy/v2/README.md](deploy/v2/README.md).
