# Copilot Instructions for AI Coding Agents

## Project Overview
This is a simple web-based calculator project. The codebase consists of three main files:
- `index.html`: Defines the calculator's UI layout and structure.
- `style.css`: Provides styling for the calculator interface.
- `script.js`: Handles all calculator logic and user interactions.

## Architecture & Data Flow
- The calculator UI is built using HTML `div` elements for buttons and display.
- Each button is assigned a class (e.g., `num`, `+`, `-`, etc.) and, for numbers, a `data-num` attribute for identification.
- The display area is a dedicated `div` with the class `display`.
- All user interaction (button clicks) is handled in `script.js`, which updates the display and performs calculations.

## Developer Workflows
- No build or test scripts are present; development is direct HTML/CSS/JS editing.
- To run the project, open `index.html` in a browser.
- No external dependencies or frameworks are used.

## Project-Specific Conventions
- Use `data-*` attributes (e.g., `data-num`) for custom button metadata instead of non-standard attributes.
- All calculator buttons are represented as `div` elements with both a `num` class and a value-specific class (e.g., `num 1`, `num +`).
- The `Clear` button resets the calculator state.

## Examples
- Number button: `<div class="num 1" data-num="1">1</div>`
- Operator button: `<div class="num +">+</div>`

## Key Files
- `index.html`: UI structure and button layout
- `style.css`: Visual styling and layout
- `script.js`: Calculator logic and event handling

## Additional Notes
- Keep all logic in `script.js` unless adding new features that require modularization.
- Follow the existing pattern for adding new buttons or features.
- No backend or server-side code is present or required.

---
If you add new conventions or workflows, update this file to help future AI agents and developers.
