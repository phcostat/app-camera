import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MinhasFotosPage } from './minhas-fotos.page';

describe('MinhasFotosPage', () => {
  let component: MinhasFotosPage;
  let fixture: ComponentFixture<MinhasFotosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MinhasFotosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
