import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app.component';
import { environment } from '../environments/environment';

describe('AppComponent', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [RouterLink],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should initialize the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(document.title).toEqual(environment.appName);
  });

  it('should have menu labels', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const menuItems = fixture.nativeElement.querySelectorAll('ion-label');
    expect(menuItems.length).toEqual(1);
    expect(menuItems[0].textContent).toContain('Home');
  });

  it('should have urls', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const links = fixture.debugElement.queryAll(By.directive(RouterLink));
    expect(links.length).toEqual(1);
    expect(links[0].injector.get(RouterLink).urlTree?.toString()).toEqual('/home');
  });

  it('should have one router outlet', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const routerOutlet = fixture.nativeElement.querySelectorAll('ion-router-outlet');
    expect(routerOutlet.length).toEqual(1);
  });

  it('should have one menubar', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const menubar = fixture.nativeElement.querySelectorAll('app-menubar');
    expect(menubar.length).toEqual(1);
  });

});
