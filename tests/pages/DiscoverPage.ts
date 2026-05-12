import { expect, type Locator, type Page } from '@playwright/test';

export class DiscoverPage {
  readonly page: Page;
  readonly discoverScreen: Locator;
  readonly recommendedCarousel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.discoverScreen = page.getByTestId('discover-screen');
    this.recommendedCarousel = page.getByTestId('recommended-carousel');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.discoverScreen).toBeVisible();
    await expect(this.recommendedCarousel).toBeVisible();
  }

  async expectMovieCardVisible(movieId: string): Promise<void> {
    await expect(this.page.getByTestId(`movie-card-${movieId}`)).toBeVisible();
    await expect(this.page.getByTestId(`poster-${movieId}`)).toBeVisible();
    await expect(this.page.getByTestId(`title-${movieId}`)).toBeVisible();
    await expect(this.page.getByTestId(`release-date-${movieId}`)).toBeVisible();
    await expect(this.page.getByTestId(`popularity-${movieId}`)).toBeVisible();
    await expect(this.page.getByTestId(`description-${movieId}`)).toBeVisible();
  }

  async openMovie(movieId: string): Promise<void> {
    await this.page.getByTestId(`movie-card-${movieId}`).click();
  }
}
