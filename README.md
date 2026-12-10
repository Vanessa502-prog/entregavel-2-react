## Reflexão — Vantagens e Desvantagens do Tailwind CSS no React

### Vantagens
- **Agilidade e produtividade:** Estilizar diretamente no JSX usando classes utilitárias evita ficar alternando entre arquivos `.jsx` e `.css` e acelera muito a criação de interfaces e variações via `props`.
- **Consistência visual (Design System):** Espaçamentos, cores e tamanhos seguem uma escala padronizada, facilitando manter a identidade visual uniforme entre componentes (`Button`, `Card`, `Badge`, `Alert`).
- **Escopo local natural e CSS enxuto:** Como os estilos ficam encapsulados nos próprios componentes React, reduz-se o risco de conflitos globais de classes e o bundle final inclui apenas as classes efetivamente utilizadas.

### Desvantagens
- **JSX mais verboso:** Componentes com muitos estados, responsividade e variações visuais podem acumular longas listas de classes no `className`, prejudicando um pouco a leitura inicial do código.
- **Curva de aprendizado inicial:** Exige memorizar os nomes das classes utilitárias e configurar ferramentas no build do projeto, diferente do CSS puro que funciona nativamente.
