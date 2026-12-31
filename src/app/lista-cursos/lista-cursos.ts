import { Component } from '@angular/core';
import { FormularioCurso } from '../formulario-curso/formulario-curso';
import { Curso, TarjetaCurso } from '../tarjeta-curso/tarjeta-curso';

@Component({
  selector: 'app-lista-cursos',
  imports: [TarjetaCurso, FormularioCurso],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
export class ListaCursos {
  siguienteId: number = 7;

  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo Web con Angular', docente: 'Ing. Carlos Pérez', cupos: 5, icono: '🅰️' },
    { id: 2, nombre: 'APIs REST con FastAPI', docente: 'Ing. María Gómez', cupos: 3, icono: '⚡' },
    { id: 3, nombre: 'Bases de Datos SQLite', docente: 'Ing. Luis Torres', cupos: 1, icono: '🗄️' },
    { id: 4, nombre: 'Python para Ciencia de Datos', docente: 'Dra. Ana Morales', cupos: 0, icono: '🐍' },
    { id: 5, nombre: 'Cálculo y Modelado', docente: 'MSc. Jorge Andrade', cupos: 4, icono: '📐' },
    { id: 6, nombre: 'Control de Versiones con Git', docente: 'Ing. Sofía Ruiz', cupos: 2, icono: '🐙' },
  ];

  agregarCurso(nuevo: Omit<Curso, 'id'>): void {
    this.cursos.push({
      id: this.siguienteId++,
      ...nuevo,
    });
  }

  eliminarCurso(id: number): void {
    this.cursos = this.cursos.filter((curso) => curso.id !== id);
  }
}