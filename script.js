const passos = [
  "Clonar o repositório com git clone",
  "Abrir a pasta do projeto no VS Code",
  "Criar uma branch nova (git checkout -b minha-branch)",
  "Editar este arquivo script.js e adicionar um passo novo à lista",
  "Ver o que mudou (git status e git diff)",
  "Fazer o commit (git add . e git commit -m ...)",
  "Enviar para o GitHub (git push origin minha-branch)",
  "Abrir um Pull Request no GitHub"
];

const CHAVE = "git-treino-feitos";
const lista = document.getElementById("lista");
const progresso = document.getElementById("progress");

function carregar() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || [];
  } catch (erro) {
    return [];
  }
}

function salvar(feitos) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(feitos));
  } catch (erro) {
    // sem armazenamento: o checklist funciona, só não é lembrado
  }
}

let feitos = carregar();

function desenhar() {
  lista.innerHTML = "";

  passos.forEach((texto, i) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const caixa = document.createElement("input");
    const span = document.createElement("span");

    caixa.type = "checkbox";
    caixa.checked = feitos.includes(i);
    span.textContent = texto;

    caixa.addEventListener("change", () => {
      feitos = caixa.checked
        ? [...feitos, i]
        : feitos.filter((n) => n !== i);
      salvar(feitos);
      desenhar();
    });

    li.classList.toggle("feito", caixa.checked);
    label.append(caixa, span);
    li.append(label);
    lista.append(li);
  });

  progresso.textContent = `${feitos.length} de ${passos.length} passos concluídos`;
}

document.getElementById("reiniciar").addEventListener("click", () => {
  feitos = [];
  salvar(feitos);
  desenhar();
});

desenhar();
