import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-header',
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
 @Input({required: true}) titulo!: string
 @Input({required: true}) subtitulo!: string

}
