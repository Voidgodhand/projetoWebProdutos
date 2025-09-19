import { Routes } from '@angular/router';
import { CadastrarProdutos } from './pages/cadastrar-produtos/cadastrar-produtos';
import { ConsultarProdutos } from './pages/consultar-produtos/consultar-produtos';

export const routes: Routes = [
    {
        path: 'cadastrar-produtos', component: CadastrarProdutos
    },
    {
        path:'consultar-produtos', component: ConsultarProdutos
    },
    {
        path: '', pathMatch: 'full', redirectTo: '/home'
    }
];
