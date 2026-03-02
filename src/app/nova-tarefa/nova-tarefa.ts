import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-nova-tarefa',
  imports: [],
  templateUrl: './nova-tarefa.html',
  styleUrl: './nova-tarefa.css',
})
export class NovaTarefa {
@Output() close = new EventEmitter<void>();

fechar() {
  this.close.emit();
}

onSubmit() {
  console.log("Tarefa criada");
}
}
