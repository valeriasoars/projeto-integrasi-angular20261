import { Component } from '@angular/core';
import { CardTarefa } from "../card-tarefa/card-tarefa";

@Component({
  selector: 'app-tarefas',
  imports: [CardTarefa],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css',
})
export class Tarefas {

  listagemTarefas = [
  { id: "1", titulo: "Estudar Angular", descricao: "Ver episódio 4 da série" },
  { id: "2", titulo: "Criar projeto", descricao: "Aplicar os conceitos na prática" },
  { id: "3", titulo: "Revisar conteúdo", descricao: "Rever Data Binding e @Input()" }
  ]
}
