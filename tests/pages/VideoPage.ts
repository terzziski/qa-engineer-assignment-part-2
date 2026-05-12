import { expect, type Locator, type Page } from '@playwright/test';

export class VideoPage {
  readonly page: Page;
  readonly videoScreen: Locator;
  readonly videoPlayer: Locator;
  readonly playbackStatus: Locator;
  readonly upNextList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.videoScreen = page.getByTestId('video-screen');
    this.videoPlayer = page.getByTestId('video-player');
    this.playbackStatus = page.getByTestId('playback-status');
    this.upNextList = page.getByTestId('up-next-list');
  }

  async expectPlaybackStarted(movieTitle: string): Promise<void> {
    await expect(this.videoScreen).toBeVisible();
    await expect(this.videoPlayer).toBeVisible();
    await expect(this.playbackStatus).toContainText(`Playing ${movieTitle}`);
    await expect(this.upNextList).toBeVisible();
  }
}
