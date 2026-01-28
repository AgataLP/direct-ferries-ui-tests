# Direct Ferries – UI Automation Task (Playwright)

## Overview

This repository contains a small UI automation framework built with **Playwright** and **JavaScript**, created as part of a technical task.

The objective of this project is to demonstrate:
- UI automation fundamentals using Playwright
- A clean and scalable project structure
- Reusable Page Object Model (POM) design
- Clear instructions on how to run the tests

The automated tests target:
 https://www.directferries.co.uk/


## Task Coverage

This project fulfils the following requirements:

- Initial Playwright setup using JavaScript  
- Two UI tests:
  - **Dover → Calais**
  - **Calais → Dover**
- Route search on the homepage
- “Search for places to stay” unticked to avoid booking.com redirect
- Selection of **any quote** from the results page
- Test execution stops after clicking the **first “Continue”** button
- Reusable and scalable test structure


## Test Scenarios

### Dover → Calais
1. Navigate to https://www.directferries.co.uk/
2. Accept cookies if the banner appears
3. Untick “Search for places to stay”
4. Search for route **Dover – Calais**
5. Submit the search
6. Select any available quote
7. Click the first **Continue** button on the results page

### Calais → Dover
Same flow as above, but searching for **Calais – Dover**.

The test stops after the first Continue click, as required.

## Project Structure

The project follows the **Page Object Model (POM)** pattern.

