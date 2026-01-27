🔗 **Live Demo:** [Favorite Icon Toggler](https://karianjahi.github.io/favorite-icon-toggler/)
# Favorite Icon Toggler ❤️🤍

A tiny vanilla **HTML/CSS/JS** mini-project that lets users mark list items as “favorite” by clicking a heart icon. Each click **toggles** between an outlined heart (not favorited) and a filled heart (favorited).

## What it does
- Displays a simple list (e.g., “Art Supplies”)
- Each list item has a heart button
- Clicking the heart toggles:
  - **Icon:** outline ↔ filled
  - **Style:** normal ↔ red (via a CSS class)

## How it works (high level)
- The page renders multiple buttons with the class `.favorite-icon`
- JavaScript selects all of them and attaches a click listener
- On click, it checks whether the button has a “favorited” class (e.g., `.filled`)
  - If yes → remove the class and show the outline heart
  - If no → add the class and show the filled heart
- CSS applies the red color to the “filled” state

## Project structure
- `index.html` — markup for the list and favorite buttons  
- `styles.css` — layout + the `.filled` styling  
- `script.js` — event listeners + toggle logic  

## Run locally
No build tools required.

1. Clone the repo:
   - Use GitHub’s **Code → HTTPS/SSH** clone URL, or download ZIP.
2. Open `index.html` in your browser  
   - Optional: use a local server (recommended) for a smoother dev flow:
     - VS Code: **Live Server** extension
     - Or any simple local server you prefer

## Customize
- **Add more items:** add more `<li>` entries with a `.favorite-icon` button.
- **Change the active color:** update the `.filled` rule in `styles.css`.
- **Use different icons:** swap the heart characters (or replace with an SVG/icon font).

## Notes / small improvements you can try
- Add `aria-pressed="true/false"` to the button for accessibility
- Persist favorites using `localStorage`
- Toggle a “favorite” state on the parent `<li>` for richer styling

## License
MIT (or update this section to match your preferred license).
