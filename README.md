# Benjor · loja de skate de rua

Landing page de uma marca fictícia de skate. Projeto autoral de estudo: do rascunho no Figma ao site responsivo, em HTML, CSS e JavaScript puros (sem framework e sem build).

**Demo:** https://eduardobrame.github.io/Benjour-landing-page/
**Design (Figma):** https://www.figma.com/design/Txooc5J1s5CqIN3YddP9G8?node-id=14-122

## O que tem na página

1. Hero com foto e blocos de cor primária (identidade do styleguide original).
2. Coleção com 4 cartões de produto: nome, detalhe, preço e botão "Ver peça".
3. Detalhe da peça em `<dialog>` e sacola com contador, guardada no `localStorage`.
4. Lookbook, depoimentos (fictícios e rotulados) e newsletter.
5. Campo de e-mail com 4 estados: padrão, foco, erro e sucesso.

## Decisões de front-end

| Tema | Como foi feito |
|---|---|
| HTML | Semântico: `header`, `nav`, `main`, `section` com `aria-labelledby`, `article`, `blockquote`, `footer` |
| CSS | Tokens em variáveis CSS, nomes no padrão BEM, mobile first, Grid e Flexbox, `clamp()` para tipografia |
| Grid | 1 produto por linha no celular, 2 no tablet e 4 no desktop (margens 20, 48 e 120 px, como no Figma) |
| Imagens | WebP em 2 tamanhos com `srcset`/`sizes`, `loading="lazy"` e `width`/`height` para evitar salto de layout (de 27 MB para 1,1 MB) |
| JavaScript | Puro, sem bibliotecas: menu do celular com `aria-expanded`, modais nativos, sacola e validação do formulário |
| Acessibilidade | Link "pular para o conteúdo", foco visível, alvos de toque de 44 px, `aria-live` para avisos, contraste conferido (grafite sobre lilás, branco sobre roxo-forte) e `prefers-reduced-motion` |

## Rodar

Não precisa instalar nada. Abra o `index.html` ou rode um servidor simples:

```bash
python3 -m http.server 8000
```

## Créditos

Fotos de banco gratuito (Pexels). Marca, produtos, preços e depoimentos são fictícios.
