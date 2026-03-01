import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-tarefa',
  imports: [],
  templateUrl: './card-tarefa.html',
  styleUrl: './card-tarefa.css',
})
export class CardTarefa {
@Input({ required: true }) titulo!: string
@Input({ required: true }) descricao!: string

completarTarefa() {
  console.log("Tarefa feita");
}

excluirTarefa() {
  console.log("Tarefa excluída:");
}
}
