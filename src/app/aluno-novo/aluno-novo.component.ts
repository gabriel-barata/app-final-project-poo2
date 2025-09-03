import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

import { Aluno } from '../models/aluno.model';
import { AlunoService } from '../services/aluno.service';
import { ConfirmDialogComponent, ConfirmDialogData } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-aluno-novo',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatFormFieldModule, MatInputModule,
    MatCardModule, MatDividerModule, MatIconModule
  ],
  templateUrl: './aluno-novo.component.html',
  styleUrls: ['./aluno-novo.component.css']
})
export class AlunoNovoComponent {

  aluno: Aluno = { idaluno: 0, nome: '', sexo: '', dt_nasc: '' };

  constructor(private alunoService: AlunoService, private router: Router, private dialog: MatDialog) { }

  inserirAluno() {
    const dialogData: ConfirmDialogData = {
      title: 'Confirmar Inclusão',
      message: `Tem certeza que deseja incluir o aluno(a) "${this.aluno.nome}"?`,
      confirmText: 'Sim, incluir',
      cancelText: 'Cancelar',
      confirmColor: 'primary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.alunoService.createAluno(this.aluno).subscribe({
          next: () => this.router.navigate(['/aluno']),
          error: (err) => console.error('Erro ao incluir aluno:', err)
        });
      }
    });
  }

  cancelar() {
    this.router.navigate(['/aluno']);
  }
}