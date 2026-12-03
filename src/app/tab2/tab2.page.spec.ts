import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { Tab2Page } from './tab2.page';

describe('Tab2Page', () => {
  let component: Tab2Page;
  let fixture: ComponentFixture<Tab2Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Tab2Page],
      imports: [IonicModule.forRoot(), RouterModule.forRoot([])],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar a página', () => {
    expect(component).toBeTruthy();
  });

  it('deve possuir dados de exibição independentes', () => {
    expect(component.pokemon).toBeNull();
    expect(component.carregando).toBe(false);
    expect(component.erro).toBe('');
  });

  it('deve exibir o botão "Buscar Outro Pokémon"', () => {
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Buscar Outro Pokémon');
  });
});
