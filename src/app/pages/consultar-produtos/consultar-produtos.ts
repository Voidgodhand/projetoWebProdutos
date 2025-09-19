import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consultar-produtos',
  imports: [
    CommonModule
  ],
  templateUrl: './consultar-produtos.html',
  styleUrl: './consultar-produtos.css'
})
export class ConsultarProdutos {
    //Atributos
    produtos: any[] = []; //array de objetos vazio

    //injeções de dependência
    http = inject(HttpClient);
    
    //Função executada sempre que a página / componente é aberto
    ngOnInit() {
      //executando a consulta de produtos na API
      this.http.get('http://localhost:8090/api/v1/produtos/consultar')
        .subscribe((response) => {
          this.produtos = response as any[];
        });
    }
}
