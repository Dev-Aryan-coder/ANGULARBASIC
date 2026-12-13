import { Routes } from '@angular/router';
import { DataBindingComponent } from './components/data-binding/data-binding.component';
import { HomeComponent } from './components/home/home.component';
import { InputandoutputComponent } from './components/inputandoutput/inputandoutput.component';
import { Pipes4Component } from './components/pipes4/pipes4.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { ServiceComponent } from './components/service/service.component';
import { LifecycleComponent } from './components/lifecycle/lifecycle.component';
import { ProductApiComponent } from './components/product-api/product-api.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { RecipesapiComponent } from './components/recipesapi/recipesapi.component';
import { ErrorComponent } from './components/error/error.component';
import { authGuard } from './guards/auth.guard';
import { BookComponent } from './components/book/book.component';
import { CreatebookComponent } from './components/createbook/createbook.component';
import { DeletebookComponent } from './components/deletebook/deletebook.component';
import { authchildGuard } from './guards/authchild.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { authdeactivateGuard } from './guards/authdeactivate.guard';
import { FormhandlingComponent } from './components/formhandling/formhandling.component';
import { Formhandling2Component } from './components/formhandling2/formhandling2.component';
import { SignalsComponent } from './components/signals/signals.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'data-binding',
        component: DataBindingComponent
    },
    {
        path: 'inputandoutput',
        component: InputandoutputComponent,
        canActivate: [authGuard]
    },
    {
        path: 'pipes',
        component: Pipes4Component
    },
    {
        path: 'directive',
        component: DirectivesComponent
    },
    {
        path: 'service',
        component: ServiceComponent
    },
    {
        path: 'lifecycle',
        component: LifecycleComponent
    },
    {
        path: 'observable',
        loadComponent: () => import('./components/observable/observable.component').then(m => m.ObservableComponent)
    },
    {
        path: 'productapi',
        component: ProductApiComponent
    },
    // {
    //     path: 'product-detail/:productId',
    //     component: ProductDetailsComponent
    // },
    {
        path: 'recipeapi',
        component: RecipesapiComponent

    },
    {
        path: 'profile',
        component: ProfileComponent,
        canDeactivate: [authdeactivateGuard]
    },
    {
        path: 'formhand1',
        component: FormhandlingComponent
    },
    {
        path: "formhand2",
        component: Formhandling2Component
    },
    {
        path: "signal",
        component: SignalsComponent
    },
    {
        path: 'books',
        component: BookComponent,
        canActivateChild: [authchildGuard],
        children: [
            {
                path: 'createbook',
                component: CreatebookComponent
            },
            {
                path: 'deletebook',
                component: DeletebookComponent
            }
        ]
    },


    {
        path: '**',
        component: ErrorComponent
    }
];
