import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FotoNovaPage } from './foto-nova.page';

describe('FotoNovaPage', () => {
  let component: FotoNovaPage;
  let fixture: ComponentFixture<FotoNovaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FotoNovaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
