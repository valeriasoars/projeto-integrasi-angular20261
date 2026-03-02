import { Injectable } from '@angular/core';
import { TarefaModel } from '../model/tarefaModel';
import { NovaTarefaModel } from '../model/novaTarefaModel';

@Injectable({
  providedIn: 'root',
})
export class TarefasService {

  private tarefas: TarefaModel[] = [];

  adicionarTarefa(novaTarefa: NovaTarefaModel) {
  this.tarefas.unshift({
    id: new Date().getTime().toString(),
    titulo: novaTarefa.titulo,
    descricao: novaTarefa.descricao,
    concluida: false
  });

   console.log(novaTarefa)
  } 

  listarTarefas(): TarefaModel[] {
   return this.tarefas;
  }

  deletarTarefa(id: string) {
    this.tarefas = this.tarefas.filter((tarefa) => tarefa.id !== id);
  }

  concluirTarefa(id: string) {
    const tarefa = this.tarefas.find(taf => taf.id === id);

    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
    }
  }
  
}
