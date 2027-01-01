# accounts Specification

## Purpose

Signing in, registering, staying signed in, and seeing user details.

## Requirements

### Requirement: Sign-in required
Every page except login, registration and the missing page SHALL require a signed-in user.

#### Scenario: Signed-out visitor
- **WHEN** a signed-out visitor opens a stockpile
- **THEN** the login page opens

### Requirement: Stay signed in
A sign-in SHALL survive a reload and be refreshed every 25 minutes while the site is open.

#### Scenario: Refresh fails
- **WHEN** the sign-in cannot be refreshed
- **THEN** the user is signed out and the login page opens

### Requirement: Register
A visitor SHALL be able to register with a username, email and password.

#### Scenario: Registered
- **WHEN** the registration form is submitted
- **THEN** the login page opens

### Requirement: User pages
Signed-in users SHALL be able to see their own details, a list of all users, and each user's email.

#### Scenario: Opening a user
- **WHEN** a user selects a name in the user list
- **THEN** that user's details are shown
