# stockpiles Specification

## Purpose

Grouping stocks into named lists, seeing how each did, and browsing other users' picks.

## Requirements

### Requirement: Your stockpiles
The home page SHALL list the signed-in user's stockpiles, each with its average day and week change in percent and an edit link.

#### Scenario: No stockpiles
- **WHEN** the user has none
- **THEN** "No stockpiles created yet." is shown

### Requirement: Create a stockpile
A user SHALL be able to create a stockpile with a name and up to five symbols.

#### Scenario: Five symbols chosen
- **WHEN** five symbols are selected
- **THEN** no further symbol can be selected

#### Scenario: Created
- **WHEN** the form is submitted
- **THEN** the home page opens and lists the new stockpile

### Requirement: Stockpile details
A stockpile's page SHALL show its name, its creator, and for each stock the current price, the day and week change in percent and dollars, and when it was last refreshed.

#### Scenario: Viewing another user's stockpile
- **WHEN** a user opens a stockpile made by someone else
- **THEN** the stocks are shown with a link to the creator and no edit link

### Requirement: Only the creator can delete
The edit page SHALL offer deletion to the stockpile's creator only.

#### Scenario: Not the creator
- **WHEN** a user opens the edit address of someone else's stockpile
- **THEN** no delete button is shown, and the page says they do not own it

#### Scenario: Deleting
- **WHEN** the creator deletes a stockpile
- **THEN** the page listing all stockpiles opens without it

### Requirement: Browse everyone's stockpiles
The stockpiles page SHALL list all users' stockpiles with creator, day change and week change.

#### Scenario: Opening a creator
- **WHEN** a user selects a creator's name
- **THEN** that user's page opens

### Requirement: Browse symbols
The symbols page SHALL list every available symbol with its company name, and each symbol's page SHALL show its recent daily prices.

#### Scenario: Opening a symbol
- **WHEN** a user selects a symbol
- **THEN** its recent daily prices are shown
