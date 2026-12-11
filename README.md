# Site da Noma Projetos e Edificações

Site feito só com HTML, CSS e JavaScript, sem programa para instalar e sem "build".
Publicado pelo Netlify a partir deste repositório do GitHub: **toda alteração salva aqui vai para o ar em cerca de 1 minuto.**

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | página principal |
| `obra.html` | página da Obra 01 |
| `assets/site.js` | **configuração**: número do WhatsApp e etapa atual da obra (no topo do arquivo) |
| `assets/favicon.svg` | ícone da aba do navegador |
| `img/` | fotos (veja `img/LEIA-ME.txt` com os nomes de cada uma) |
| `netlify.toml` | configuração do Netlify (não precisa mexer) |

## Como editar pelo navegador (sem instalar nada)

1. Abra o arquivo no GitHub e clique no **lápis** (Edit this file).
2. Use **Ctrl+F** para achar o texto que quer trocar. Troque só o texto, sem apagar os sinais `<` `>` em volta.
3. Clique em **Commit changes** e confirme. Em cerca de 1 minuto o site atualiza.

Para voltar atrás: na aba **History** do arquivo dá para ver e restaurar qualquer versão anterior.

### Antes de publicar, preencham

- `assets/site.js` → `whatsapp: ''` → o número da Noma com DDD, só números. Ex.: `'48999999999'`.
- `assets/site.js` → `obraEtapa: 3` → etapa atual da Obra 01 (1 a 7).
- Textos entre colchetes nas páginas, como `[seu e-mail]`, `[horário]`, `[Bairro]`, `[Cidade]`, `[Nome da obra]`, `[ano]`.
  No GitHub, Ctrl+F e procure por `[`.

### Fotos

Na pasta `img`, clique em **Add file > Upload files** e envie as fotos **com os nomes que estão em `img/LEIA-ME.txt`**.
Para trocar uma foto, envie outra com o mesmo nome.
