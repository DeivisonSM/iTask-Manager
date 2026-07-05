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