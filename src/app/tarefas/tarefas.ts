import { Component } from '@angular/core';
import { CardTarefa } from "../card-tarefa/card-tarefa";
import { NovaTarefa } from "../nova-tarefa/nova-tarefa";
import { TarefasService } from '../service/tarefasService';

@Component({
  selector: 'app-tarefas',
  imports: [CardTarefa, NovaTarefa],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css',
})
export class Tarefas {

  isAdicionando = false;

  constructor(private tarefaService: TarefasService) {}

  adicionarTarefa() {
    this.isAdicionando = true;
  }

  fecharDialogo() {
    this.isAdicionando = false;
  }

 listagemTarefas() {
  return this.tarefaService.listarTarefas();
 }
}
