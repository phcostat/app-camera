import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FotosPublicasPage } from './fotos-publicas.page';

describe('FotosPublicasPage', () => {
  let component: FotosPublicasPage;
  let fixture: ComponentFixture<FotosPublicasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FotosPublicasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
