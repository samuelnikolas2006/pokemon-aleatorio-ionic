import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { Tab1Page } from './tab1.page';

describe('Tab1Page', () => {
  let component: Tab1Page;
  let fixture: ComponentFixture<Tab1Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Tab1Page],
      imports: [IonicModule.forRoot(), RouterModule.forRoot([])],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar a página', () => {
    expect(component).toBeTruthy();
  });

  it('deve iniciar sem Pokémon, sem carregamento e sem erro', () => {
    expect(component.pokemon).toBeNull();
    expect(component.carregando).toBe(false);
    expect(component.erro).toBe('');
  });

  it('deve exibir o botão "Buscar Pokémon"', () => {
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Buscar Pokémon');
  });
});
