import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ModalController } from '@ionic/angular/lazy';

@Component({
  selector: 'app-auth-menu-user',
  templateUrl: './auth-menu-user.component.html',
  styleUrls: ['./auth-menu-user.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class AuthMenuUserComponent {
  private modalCtrl = inject(ModalController);

  dismissModal() {
    this.modalCtrl.dismiss();
  }
}
