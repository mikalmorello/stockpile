# site-shell Specification

## Purpose

Routing, direct links and deployment of the static site.

## Requirements

### Requirement: Direct links open
Any page address SHALL work when loaded directly, and an unknown address SHALL show the missing page.

#### Scenario: Reloading a page
- **WHEN** a signed-in user reloads a stockpile's page
- **THEN** the same stockpile is shown

### Requirement: Movable base address
The site SHALL take its base address from the `BASE_PATH` build setting.

#### Scenario: Custom domain
- **WHEN** the Pages configuration changes to a custom domain and the site is redeployed
- **THEN** pages and assets load without any code change

### Requirement: Automated build and deploy
The site SHALL be built on pull requests, and deployed to GitHub Pages on every push to `main`.

#### Scenario: Failing build
- **WHEN** the build fails on `main`
- **THEN** the site already online stays as it was
