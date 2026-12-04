# Portfólio · Maria Eduarda Alves Santos

Portfólio profissional de **Analista de Modern Work & Segurança**, com visual inspirado em consoles administrativos de nuvem (estilo Fluent).

Site 100% estático (HTML + CSS + JavaScript puro): sem build, sem dependências.

## Estrutura

```
index.html        → estrutura da página (barra superior, menu lateral, painéis)
css/style.css     → tema claro/escuro, layout e animações
js/data.js        → TODO o conteúdo profissional, em PT · EN · ES (é aqui que você atualiza o portfólio)
js/i18n.js        → textos da interface (menus, botões, títulos) nos 3 idiomas
js/app.js         → páginas, busca, filtros e interações
assets/           → coloque aqui sua foto (ex.: assets/foto.jpg)
```

## Idiomas (PT · EN · ES)

O visitante troca o idioma pelo botão 🌐 no topo. A escolha fica salva no navegador,
e na primeira visita o site usa o idioma do navegador. Você pode compartilhar um link
já no idioma certo: `?lang=en` ou `?lang=es` (ex.: `https://maduas.github.io/portfolio/?lang=en`).

No `data.js`, cada texto pode ser:

```js
cargo: "IT Support Assistant"                                  // igual nos 3 idiomas
cargo: { pt: "Analista de TI", en: "IT Analyst", es: "Analista de TI" }  // um por idioma
```

Se faltar `en` ou `es`, aparece a versão em português. Datas são escritas como `"2026-08"`
(e `fim: null` para "presente"); o mês é traduzido automaticamente.

## Como atualizar

Edite apenas **`js/data.js`**:

| Quero…                         | Onde editar                                                  |
|--------------------------------|--------------------------------------------------------------|
| Adicionar um novo emprego      | Coloque um objeto no **início** de `experiencias` e marque `atual: true` (remova do anterior) |
| Adicionar uma certificação     | Novo item em `certificacoes` (`link` = URL da credencial no Microsoft Learn/Credly) |
| Adicionar recomendações        | Itens em `recomendacoes` (nome, cargo, relação, data, texto) |
| Trocar a foto                  | Salve em `assets/foto.jpg` e preencha `perfil.foto`          |
| Ajustar números da página inicial | `metricas`                                               |

Os contadores do menu, a busca global e os filtros se atualizam sozinhos.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `portfolio`, ou `SEU-USUARIO.github.io` para ficar na raiz).
2. Envie estes arquivos:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/portfolio.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
4. Em ~1 minuto o site estará em `https://SEU-USUARIO.github.io/portfolio/`.

Para testar localmente, basta abrir `index.html` no navegador.

## Recursos

- Página inicial em formato de dashboard (cards, contadores animados, "integridade dos serviços")
- Menu lateral recolhível, iniciador de apps (waffle) e cartão de perfil
- Busca global com atalho <kbd>/</kbd> e navegação por teclado
- Painel lateral com detalhes de cada certificação
- Experiências expansíveis com filtro por tecnologia
- Tema claro/escuro (lembra a preferência), responsivo e com suporte a `prefers-reduced-motion`
