# Storybook 11 docgen ignores components in a referenced TypeScript project

`tsconfig.json` owns the story file and has a project reference to `tsconfig.src.json`, which owns the component and excludes stories. This is a common way to keep stories out of the production program.

```sh
npm install
npm run build-storybook
jq '.components.button' storybook-static/services/core/docgen/button.json
```

Expected: `reactComponentMeta.props` contains `label` and `variant`.

Actual: no props, and `error.name` is `"No component import found"`.

Remove `references` from `tsconfig.json` and build again: the props are there.
