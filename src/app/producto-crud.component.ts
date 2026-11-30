import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from './producto.model';
import { ProductoService } from './producto.service';

@Component({
  selector: 'app-producto-crud',
  imports: [FormsModule, DatePipe],
  templateUrl: './producto-crud.component.html'
})
export class ProductoCrudComponent implements OnInit {
  private servicio = inject(ProductoService);
  productos = signal<Producto[]>([]);
  mensaje = signal('');
  formulario = new Producto();

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.servicio.listar().subscribe({
      next: (lista) => this.productos.set(lista),
      error: () => this.mensaje.set('No se pudo conectar con el backend (¿está encendido?)')
    });
  }

  guardar(): void {
    const id = this.formulario.id;
    const peticion = id
      ? this.servicio.actualizar(id, this.formulario)
      : this.servicio.crear(this.formulario);

    peticion.subscribe({
      next: () => {
        this.cancelar();
        this.cargar();
      },
      error: () => this.mensaje.set('No se pudo guardar el producto')
    });
  }

  editar(p: Producto): void {
    this.formulario = Object.assign(new Producto(), p);
    this.mensaje.set('');
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.servicio.eliminar(id).subscribe({
      next: () => this.cargar(),
      error: () => this.mensaje.set('No se pudo eliminar el producto')
    });
  }

  cancelar(): void {
    this.formulario = new Producto();
    this.mensaje.set('');
  }
}