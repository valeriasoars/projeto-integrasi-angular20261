import { Component, signal } from '@angular/core';
import { Header } from "./header/header";
import { CardTarefa } from "./card-tarefa/card-tarefa";
import { Tarefas } from "./tarefas/tarefas";

@Component({
  selector: 'app-root',
  imports: [Header, Tarefas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
