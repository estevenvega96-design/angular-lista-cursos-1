import { Component } from '@angular/core';
import { ListaCursos } from './lista-cursos/lista-cursos';

@Component({
  selector: 'app-root',
  imports: [ListaCursos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}