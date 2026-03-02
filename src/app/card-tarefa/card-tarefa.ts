import { Component, Input } from '@angular/core';
import { TarefaModel } from '../model/tarefaModel';
import { TarefasService } from '../service/tarefasService';

@Component({
  selector: 'app-card-tarefa',
  imports: [],
  templateUrl: './card-tarefa.html',
  styleUrl: './card-tarefa.css',
})
export class CardTarefa {
@Input({required: true}) tarefa!: TarefaModel

constructor(private tarefasService: TarefasService) {}

completarTarefa() {
   this.tarefasService.concluirTarefa(this.tarefa.id);
}

excluirTarefa() {
  this.tarefasService.deletarTarefa(this.tarefa.id);
}
}
