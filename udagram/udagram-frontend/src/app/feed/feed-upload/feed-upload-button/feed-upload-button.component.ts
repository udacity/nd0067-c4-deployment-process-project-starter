import { Component, OnInit, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { ModalController } from '@ionic/angular/lazy';
import { FeedUploadComponent } from '../feed-upload.component';
import { AuthService } from '../../../auth/services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-feed-upload-button',
  templateUrl: './feed-upload-button.component.html',
  styleUrls: ['./feed-upload-button.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class FeedUploadButtonComponent implements OnInit, OnDestroy {
  private modalController = inject(ModalController);
  private auth = inject(AuthService);


  isLoggedIn: boolean;
  loginSub: Subscription;

  ngOnInit() {
    this.loginSub = this.auth.currentUser$.subscribe((user) => {
      this.isLoggedIn = user !== null;
    });
  }

  ngOnDestroy(): void {
    if (this.loginSub) {
      this.loginSub.unsubscribe();
    }
  }

  async presentUploadForm() {
    const modal = await this.modalController.create({
      component: FeedUploadComponent,
    });
    return await modal.present();
  }

}
