import { Component, OnInit, Input, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { FeedItem } from '../models/feed-item.model';
import { FeedProviderService } from '../services/feed.provider.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-feed-list',
  templateUrl: './feed-list.component.html',
  styleUrls: ['./feed-list.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class FeedListComponent implements OnInit, OnDestroy {
  private feed = inject(FeedProviderService);

  @Input() feedItems: FeedItem[];
  subscriptions: Subscription[] = [];

  async ngOnInit() {
    this.subscriptions.push(
      this.feed.currentFeed$.subscribe((items) => {
      this.feedItems = items;
    }));

    await this.feed.getFeed();
  }

  ngOnDestroy(): void {
    for (const subscription of this.subscriptions) {
      subscription.unsubscribe();
    }
  }
}
