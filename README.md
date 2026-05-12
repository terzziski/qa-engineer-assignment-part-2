# QA Engineer Assignment - Part 2

This repository contains a small demo web application and Playwright automation tests for the assignment scenario:

- Login screen
- Recommended content screen
- Video playback screen

The goal is not to build a production application, but to provide a working web version of the described mobile functionality so automation skills can be demonstrated during the interview.

## Tech Stack

- Demo app: HTML, CSS, JavaScript, Vite
- Automation: Playwright + TypeScript
- Pattern: Page Object Model

## Covered Automated Scenarios

1. Verify Login screen displays available login options:
   - Microsoft
   - Google
   - Email access
   - Administrator invitation info message
2. Verify validation when email/password are empty
3. Verify validation for invalid email format
4. Verify successful email/password login
5. Verify recommended content carousel is displayed
6. Verify recommended movie card displays title, poster, release date, popularity, and short description
7. Verify selecting a movie opens the video screen and playback starts

## Test Credentials

Use the following test user:

```text
Email: qa@example.com
Password: Password123
```

## Project Structure

```text
qa-part2-solution/
  app/
    index.html
    styles.css
    app.js

  tests/
    pages/
      LoginPage.ts
      DiscoverPage.ts
      VideoPage.ts

    specs/
      login.spec.ts
      recommended-content.spec.ts

  playwright.config.ts
  package.json
  README.md
```

## How to Run

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open Playwright report:

```bash
npm run report
```

Start the demo app manually:

```bash
npm run start
```

Then open:

```text
http://127.0.0.1:5173/login
```

## Interview Explanation

For Part 2, I automated the most critical user journey:

```text
Login -> Recommended Content -> Select Movie -> Video Playback
```

I used Playwright with TypeScript and Page Object Model because it provides:

- Clear separation between test logic and page interactions
- Reusable selectors and actions
- Better maintainability as the app grows
- Cross-browser and mobile viewport testing support

The demo uses mocked authentication and mocked content data. In a real project, I would connect the tests to a dedicated test environment, use stable test users, and avoid testing real third-party SSO flows directly in every regression run. For Google/Microsoft/SAML, I would normally validate provider redirects or use mocked/stubbed authentication depending on the environment and company security policy.
