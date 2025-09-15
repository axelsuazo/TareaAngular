import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';  // 👈 Importar aquí

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TaskListComponent } from './components/task-list/task-list.component';

@NgModule({
  declarations: [
    AppComponent,
    TaskListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule   // 👈 Agregar aquí para usar *ngIf y *ngFor
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
