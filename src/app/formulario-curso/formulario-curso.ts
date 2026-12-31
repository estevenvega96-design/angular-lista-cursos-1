import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso } from '../tarjeta-curso/tarjeta-curso';

@Component({
  selector: 'app-formulario-curso',
  imports: [FormsModule],
  templateUrl: './formulario-curso.html',
  styleUrl: './formulario-curso.css',
})
export class FormularioCurso {
  @Output() cursoCreado = new EventEmitter<Omit<Curso, 'id'>>();

  nombre: string = '';
  docente: string = '';
  cupos: number | null = null;
  icono: string = '📘';
  mensajeError: string = '';

  guardarCurso(): void {
    const nombreLimpio = this.nombre.trim();
    const docenteLimpio = this.docente.trim();

    if (!nombreLimpio || !docenteLimpio || this.cupos === null || this.cupos < 1) {
      this.mensajeError = 'Todos los campos son obligatorios y los cupos deben ser al menos 1.';
      return;
    }

    this.cursoCreado.emit({
      nombre: nombreLimpio,
      docente: docenteLimpio,
      cupos: this.cupos,
      icono: this.icono || '📘',
    });

    this.nombre = '';
    this.docente = '';
    this.cupos = null;
    this.icono = '📘';
    this.mensajeError = '';
  }
}