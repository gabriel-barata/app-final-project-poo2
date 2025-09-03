import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-aluno-editar',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatFormFieldModule, MatInputModule,
    MatCardModule, MatDividerModule, MatIconModule
  ],
  templateUrl: './aluno-editar.component.html',
  styleUrls: ['./aluno-editar.component.css']
})
export class AlunoEditarComponent implements OnInit {

  aluno: Aluno = { idaluno: 0, nome: '', sexo: '', dt_nasc: '' };

  constructor(
    private alunoService: AlunoService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.alunoService.getAlunoById(parseInt(id, 10)).subscribe({
        next: (dado) => this.aluno = dado,
        error: (erro) => console.error(erro)
      });
    }
  }

  atualizar() {
    const dialogData: ConfirmDialogData = {
      title: 'Confirmar Atualização',
      message: `Tem certeza que deseja atualizar os dados do aluno(a) "${this.aluno.nome}"?`,
      confirmText: 'Sim, atualizar',
      cancelText: 'Cancelar',
      confirmColor: 'primary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.alunoService.updateAluno(this.aluno.idaluno, this.aluno).subscribe({
          next: () => this.router.navigate(['/aluno']),
          error: (err) => console.error('Erro ao atualizar aluno:', err)
        });
      }
    });
  }

  cancelar() {
    this.router.navigate(['/aluno']);
  }
}