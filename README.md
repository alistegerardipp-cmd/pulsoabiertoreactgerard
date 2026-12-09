# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```
git push
See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and 

se añadio categories.
y se modifico ## Mejora de mantenibilidad
- **Problema:** La URL de la API en `criptoService.ts` tenía la lista de monedas escrita a mano (`bitcoin,ethereum,solana`), duplicando la constante `IDS_ADMITIDOS`. Agregar o quitar una moneda exigía cambiar dos lugares.
- **Cambio:** Construí la URL con `IDS_ADMITIDOS.join(',')`, de modo que la lista de monedas queda definida en un solo lugar (`src/types/cripto.ts`).
- **Verificación:** `npx tsc -b`, `npm run test` y `npm run build` pasan sin errores, y comprobé manualmente que el listado y el detalle muestran los mismos precios que antes.

la url para la pagina es este https://pulsoabiertoreactgerard.vercel.app/