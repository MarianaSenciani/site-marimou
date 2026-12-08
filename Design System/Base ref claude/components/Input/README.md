# Input

Campo de texto de uma linha, tema-aware, com rótulo, apoio, erro e foco em lima.

Diferente do painel (que usa `field-bg` escuro fixo), este campo usa `surface` e `hairline`, então funciona nos dois temas. O foco leva a borda a `lime` com um anel suave; o erro usa `error-border` e a mensagem em `error-text`.

## Anatomia

Rótulo (`field__label`), campo e, abaixo, `hint` ou `error` (o erro substitui o apoio e marca `aria-invalid`).

## Estados

Repouso, foco, inválido e desabilitado (opacidade 0.5).

## Props

`InputProps`: `label`, `hint`, `error`, `invalid`, `size` (sm/md), `placeholder`, `type`, mais os atributos nativos do input. Em formulário controlado use `value` + `onChange`; para exemplo estático, `defaultValue`.
