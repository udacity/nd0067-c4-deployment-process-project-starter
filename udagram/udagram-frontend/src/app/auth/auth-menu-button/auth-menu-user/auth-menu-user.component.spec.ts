import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthMenuUserComponent } from './auth-menu-user.component';
import { ModalController } from '@ionic/angular/lazy';

describe('AuthMenuUserPage', () => {
  let component: AuthMenuUserComponent;
  let fixture: ComponentFixture<AuthMenuUserComponent>;
  let modalSpy;
  let modalCtrlSpy;

  beforeEach(async () => {
    modalSpy = { dismiss: vi.fn() };
    modalCtrlSpy = { create: vi.fn(() => modalSpy), dismiss: vi.fn() };

    await TestBed.configureTestingModule({
      providers: [
        {
          provide: ModalController,
          useValue: modalCtrlSpy
        }
      ],
      declarations: [ AuthMenuUserComponent ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthMenuUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
