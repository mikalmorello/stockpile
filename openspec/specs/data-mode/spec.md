# data-mode Specification

## Purpose

One switch between mock and live data. The public site runs on mock data.

## Requirements

### Requirement: One switch
`LIVE_DATA_URL` in `public/data-mode.js` SHALL be the only setting that chooses mock or live data.

#### Scenario: Empty
- **WHEN** it is empty
- **THEN** the site answers its own data requests with mock data, shows a closable "Beta mode: mock data" banner and the Beta tag, and fills in the login form

#### Scenario: A live address
- **WHEN** it holds a backend's address
- **THEN** the site uses that backend, and the banner, Beta tag and filled-in login are gone

### Requirement: No stock service in mock mode
In mock mode the site SHALL NOT call a stock price service or any backend.

#### Scenario: Signing in
- **WHEN** a visitor signs in with any username and password
- **THEN** they are signed in without a request leaving the browser

### Requirement: Changes stay in the browser
Changes made in mock mode SHALL be saved in the visitor's browser only.

#### Scenario: Returning visitor
- **WHEN** a visitor creates a stockpile and reloads
- **THEN** it is still there, and no other visitor sees it

### Requirement: No unlicensed prices
Real prices SHALL NOT be shown publicly without a data licence that allows it and the owner's approval of its cost.

#### Scenario: Free price tier
- **WHEN** a price service's free tier does not allow public display
- **THEN** the public site stays on mock data
