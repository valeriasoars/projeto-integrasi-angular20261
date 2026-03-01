import { Component, signal } from '@angular/core';
import { Header } from "./header/header";
import { CardTarefa } from "./card-tarefa/card-tarefa";

@Component({
  selector: 'app-root',
  imports: [Header, CardTarefa],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
