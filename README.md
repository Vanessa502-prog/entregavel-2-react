# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Reflexão — Vantagens e Desvantagens do Tailwind CSS no React

### Vantagens
- **Agilidade e produtividade:** Estilizar diretamente no JSX usando classes utilitárias evita ficar alternando entre arquivos `.jsx` e `.css` e acelera muito a criação de interfaces e variações via `props`.
- **Consistência visual (Design System):** Espaçamentos, cores e tamanhos seguem uma escala padronizada, facilitando manter a identidade visual uniforme entre componentes (`Button`, `Card`, `Badge`, `Alert`).
- **Escopo local natural e CSS enxuto:** Como os estilos ficam encapsulados nos próprios componentes React, reduz-se o risco de conflitos globais de classes e o bundle final inclui apenas as classes efetivamente utilizadas.

### Desvantagens
- **JSX mais verboso:** Componentes com muitos estados, responsividade e variações visuais podem acumular longas listas de classes no `className`, prejudicando um pouco a leitura inicial do código.
- **Curva de aprendizado inicial:** Exige memorizar os nomes das classes utilitárias e configurar ferramentas no build do projeto, diferente do CSS puro que funciona nativamente.