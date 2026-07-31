function formatarData(data: Date): string {
    const dataFormatada = data.toLocaleDateString("pt-BR");

    const horaFormatada = data.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    return `${dataFormatada} às ${horaFormatada}`;
}

class Tarefa {
    titulo: string;
    descricao: string;
    concluida: boolean;
    data: Date;

    constructor(_titulo: string, _descricao: string) {
        this.titulo = _titulo;
        this.descricao = _descricao;
        this.concluida = false;
        this.data = new Date();
    }
}

class ListaDeTarefas {
    tarefas: Tarefa[] = [];

    infoTarefasConcluidas: HTMLElement;
    infoTarefasPendentes: HTMLElement;
    infoProgressoPorcentagem: HTMLSpanElement;
    infoProgressoQuantidade: HTMLParagraphElement;
    infoProgressoBarra: HTMLDivElement;

    botaoAdicionar: HTMLButtonElement;
    inputTitulo: HTMLInputElement;
    inputDescricao: HTMLInputElement;
    divLista: HTMLDivElement;

    infoQuantidadeTarefas: HTMLSpanElement;
    botaoLimpar: HTMLButtonElement;

    constructor() {
        this.infoTarefasConcluidas = document.getElementById("tarefasConcluidas") as HTMLElement;
        this.infoTarefasPendentes = document.getElementById("tarefasPendentes") as HTMLElement;
        this.infoProgressoPorcentagem = document.getElementById("progressoPorcentagem") as HTMLSpanElement;
        this.infoProgressoQuantidade = document.getElementById("progressoQuantidade") as HTMLParagraphElement;
        this.infoProgressoBarra = document.getElementById("progressoBarra") as HTMLDivElement;

        this.botaoAdicionar = document.getElementById("addTarefa") as HTMLButtonElement;
        this.inputTitulo = document.getElementById("tituloTarefa") as HTMLInputElement;
        this.inputDescricao = document.getElementById("descricaoTarefa") as HTMLInputElement;
        this.divLista = document.getElementById("listaTarefas") as HTMLDivElement;

        this.infoQuantidadeTarefas = document.getElementById("qtdTarefas") as HTMLSpanElement;
        this.botaoLimpar = document.getElementById("limparTarefas") as HTMLButtonElement;

        this.renderizar();
        this.inicializarEventos();
    }

    inicializarEventos() {
        this.botaoAdicionar.addEventListener("click", () => {
            this.adicionarTarefa();
        })

        this.inputTitulo.addEventListener("input", () => {
            this.botaoAdicionar.disabled = this.inputTitulo.value.trim() === "";
        });

        this.botaoLimpar.addEventListener("click", () => {
            this.limparTarefas();
        });
    }

    adicionarTarefa() {
        const tituloDigitado = this.inputTitulo.value.trim();
        const descricaoDigitada = this.inputDescricao.value.trim();

        if (tituloDigitado === "") return;

        const novaTarefa = new Tarefa(tituloDigitado, descricaoDigitada);
        this.tarefas.unshift(novaTarefa);

        this.inputTitulo.value = "";
        this.inputDescricao.value = "";
        this.botaoAdicionar.disabled = true;

        this.renderizar();
    }

    concluirTarefa(indice: number) {
        this.tarefas[indice].concluida = !this.tarefas[indice].concluida;
        this.renderizar();
    }

    excluirTarefa(indice: number) {
        this.tarefas.splice(indice, 1);
        this.renderizar();
    }

    limparTarefas() {
        if (this.tarefas.length === 0) return;

        if (confirm("Deseja realmente excluir todas as tarefas?")) {
            this.tarefas = [];
            this.renderizar();
        }
    }

    renderizar() {
        this.renderizarInfosTela();
        this.renderizarListaTarefas();
    }

    renderizarInfosTela() {
        const totalTarefas = this.tarefas.length;
        const totalConcluidas = this.tarefas.filter(tarefa => tarefa.concluida).length;
        const totalPendentes = this.tarefas.filter(tarefa => !tarefa.concluida).length;

        const porcentagemConcluidas = totalTarefas === 0 ? 0 : ((100 * totalConcluidas) / totalTarefas);

        this.infoTarefasConcluidas.innerText = String(totalConcluidas);
        this.infoTarefasPendentes.innerText = String(totalPendentes);
        this.infoProgressoPorcentagem.innerText = `${porcentagemConcluidas.toFixed(0)}%`;
        this.infoProgressoQuantidade.innerText = `${totalConcluidas} de ${totalTarefas} tarefas concluídas.`;
        this.infoProgressoBarra.style.width = `${porcentagemConcluidas}%`;
        this.infoQuantidadeTarefas.innerText = `${totalTarefas} ${totalTarefas === 1 ? "tarefa" : "tarefas"}`;

        this.botaoLimpar.style.display = totalTarefas === 0 ? "none" : "flex";
    }

    renderizarListaTarefas() {
        this.divLista.innerHTML = "";

        if (this.tarefas.length === 0) {
            const mensagem = document.createElement("div");

            mensagem.className = "sem-tarefas";
            mensagem.innerHTML = `
                <i class="bi bi-clipboard-x"></i>
                <h3>Nenhuma tarefa encontrada</h3>
                <p>Adicione sua primeira tarefa para começar a organizar seu dia.</p>
            `;

            this.divLista.appendChild(mensagem);
            return;
        }

        this.tarefas.forEach((tarefa, indice) => {
            const article = document.createElement('article');

            article.className = `tarefa card ${tarefa.concluida ? "concluida" : "pendente"}`;

            article.innerHTML = `
                <div class="tarefa-header">
                    <div class="titulo">
                        <input type="checkbox" ${tarefa.concluida ? "checked" : ""}>
                        <h3>${tarefa.titulo}</h3>
                    </div>

                    <span class="selo ${tarefa.concluida ? "selo-concluida" : "selo-pendente"}">
                        ${tarefa.concluida ? "Concluída" : "Pendente"}
                    </span>
                </div>

                <p class="descricao">${tarefa.descricao}</p>

                <div class="tarefa-footer">
                    <span class="data">
                        <i class="bi bi-clock"></i> ${formatarData(tarefa.data)}
                    </span>

                    <button class="delete"><i class="bi bi-trash3"></i></button>
                </div>
            `;

            const checkbox = article.querySelector('input[type="checkbox"]');

            if (checkbox instanceof HTMLInputElement) {
                checkbox.addEventListener("change", () => {
                    this.concluirTarefa(indice);
                });
            }

            const botaoExcluir = article.querySelector(".delete");

            if (botaoExcluir instanceof HTMLButtonElement) {
                botaoExcluir.addEventListener("click", () => {
                    if (confirm(`Excluir "${tarefa.titulo}"?`)) {
                        this.excluirTarefa(indice);
                    }
                });
            }

            this.divLista.appendChild(article);
        })
    }
}

new ListaDeTarefas();
