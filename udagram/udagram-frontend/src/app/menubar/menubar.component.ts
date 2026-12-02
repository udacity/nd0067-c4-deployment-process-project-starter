import { Component, ChangeDetectionStrategy } from '@angular/core';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrls: ['./menubar.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class MenubarComponent {
  public appName = environment.appName;

}
