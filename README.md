# Git Treino

Projeto simples (HTML, CSS e JavaScript) para praticar o fluxo básico de Git e GitHub com o VS Code.

## Como abrir o projeto

Dê dois cliques no `index.html` ou, no VS Code, clique com o botão direito nele e escolha **Open with Live Server** (extensão opcional).

## Praticando

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/git-treino.git
   ```
2. Abra a pasta no VS Code: `File > Open Folder` ou, no terminal, `code git-treino`.
3. Crie uma branch: `git checkout -b minha-branch`.
4. Edite o `script.js` e adicione um passo novo na lista `passos`.
5. Confira as mudanças: `git status` e `git diff`.
6. Faça o commit:
   ```bash
   git add .
   git commit -m "Adiciona novo passo ao checklist"
   ```
7. Envie para o GitHub: `git push origin minha-branch`.
8. No GitHub, abra um Pull Request e faça o merge.
9. Volte para a main e atualize: `git checkout main` e `git pull`.

## Estrutura

```
git-treino/
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```
