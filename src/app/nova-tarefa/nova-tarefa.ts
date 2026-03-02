import { Component, EventEmitter, Output } from '@angular/core';
import { TarefasService } from '../service/tarefasService';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nova-tarefa',
  imports: [FormsModule],
  templateUrl: './nova-tarefa.html',
  styleUrl: './nova-tarefa.css',
})
export class NovaTarefa {
@Output() close = new EventEmitter<void>();

entreTitulo = ""
entreDescricao = ""


constructor(private tarefasService: TarefasService) {}

fechar() {
  this.close.emit();
}

onSubmit() {
  this.tarefasService.adicionarTarefa({
    titulo: this.entreTitulo,
    descricao: this.entreDescricao
  });
  this.fechar();
}
}
