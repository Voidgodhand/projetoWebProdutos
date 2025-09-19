import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-produtos',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './cadastrar-produtos.html',
  styleUrl: './cadastrar-produtos.css'
})
export class CadastrarProdutos {
  mensagemSucesso = signal('');
  mensagemErro = signal('');

  http = inject(HttpClient);
  fb = inject(FormBuilder);

  form = this.fb.group({
    nome: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    preco: new FormControl('', [Validators.required]),
    quantidade: new FormControl('', [Validators.required]),
  });

  onSubmit() {
    this.mensagemSucesso.set('');
    this.mensagemErro.set('');
    //fazendo uma requisição HTTP POST para cadastrar o produto na API
    this.http.post('http://localhost:8090/api/v1/produtos/cadastrar', this.form.value)
      .subscribe({
        next: () => {
          this.mensagemSucesso.set(`Produto ${this.form.value.nome} cadastrado com sucesso!`);
          this.form.reset();
        },
        error: (err) => {
          console.error(err);
          this.mensagemErro.set('Falha ao cadastrar produto!');
        }
      });
  }
}
