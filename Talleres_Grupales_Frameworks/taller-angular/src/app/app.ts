import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Tutoria {
  id: number;
  materia: string;
  estado: 'Pendiente' | 'Confirmada';
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nuevaMateria = '';

  tutorias: Tutoria[] = [
    { id: 1, materia: 'Bases de Datos', estado: 'Confirmada' },
    { id: 2, materia: 'Admin de Servidores', estado: 'Pendiente' },
    { id: 3, materia: 'Aplicaciones Web', estado: 'Confirmada' }
  ];

  agregarTutoria() {
    const materia = this.nuevaMateria.trim();
    if (!materia) return;

    this.tutorias.push({
      id: Date.now(),
      materia: materia,
      estado: 'Pendiente'
    });
    this.nuevaMateria = '';
  }

  cambiarEstado(tutoria: Tutoria) {
    tutoria.estado = tutoria.estado === 'Pendiente' ? 'Confirmada' : 'Pendiente';
  }
}