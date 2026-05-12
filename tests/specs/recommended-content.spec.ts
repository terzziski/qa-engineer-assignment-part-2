import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DiscoverPage } from '../pages/DiscoverPage';
import { VideoPage } from '../pages/VideoPage';

test.describe('Recommended content and video playback', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginWithEmail('qa@example.com', 'Password123');
  });

  test('shows recommended movie card details', async ({ page }) => {
    const discoverPage = new DiscoverPage(page);

    await discoverPage.expectLoaded();
    await discoverPage.expectMovieCardVisible('casablanca');
  });

  test('opens selected recommended movie and starts playback', async ({ page }) => {
    const discoverPage = new DiscoverPage(page);
    const videoPage = new VideoPage(page);

    await discoverPage.openMovie('casablanca');

    await videoPage.expectPlaybackStarted('Casablanca');
  });
});
