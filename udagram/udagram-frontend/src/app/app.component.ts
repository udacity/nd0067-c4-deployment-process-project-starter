import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class AppComponent implements OnInit {
  public appPages = [
    {
      title: 'Home',
      url: '/home',
      icon: 'home'
    }
  ];

  public appName = environment.appName;

  ngOnInit() {
    document.title = environment.appName;
  }
}
