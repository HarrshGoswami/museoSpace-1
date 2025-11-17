```
# MuseoSpace — Virtual Art Exhibition Experience

MuseoSpace is a scroll-driven, cinematic microsite that guides visitors through a curated virtual art tour. The experience combines immersive visuals, ambient audio, and lightweight interactions to spotlight themed collections and capture visitor reflections.

## Features

- Dynamic carousel of five curated art collections with progress feedback.
- Artwork focus grid with modal details for each piece.
- Visitor reflection form with validation, rating slider, and favorite artwork selector.
- Ambient audio toggle, toast notifications, and restart tour controls.
- Thank-you modal that confirms successful submissions.

## Getting Started

1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
2. Ensure the accompanying `styles.css` and `script.js` files remain in the same directory.
3. Scroll or use the gallery navigation buttons to explore the collections.

## Available Interactions

- **Start the tour**: Scrolls directly to the gallery section.
- **Navigate collections**: Use the arrows to cycle through the five curated eras.
- **Inspect artworks**: Click any card in the focus grid to open a detail modal.
- **Provide feedback**: Submit the reflection form to trigger validation and a thank-you modal; errors surface as toasts.
- **Restart tour**: Jump back to the top and reset the gallery position.
- **Audio control**: Toggle the ambient score on/off.

## Accessibility & UX Notes

- Semantic HTML sections and ARIA attributes for modals, progress bar, and toast.
- Keyboard support for modal dismissal (`Escape`) and focusable cards (`Enter`).
- Responsive layout with CSS Grid adjustments below 900 px and 600 px.

## Customization

- Update `artworkCollections` in `script.js` to change eras, artwork data, or tags.
- Modify colors, typography, or spacing via CSS custom properties defined near the top of `styles.css`.
- Replace the ambient audio source (`#ambientAudio`) for different soundscapes.

## Contributing

Feel free to fork and adapt the experience. If you discover issues or have ideas for enhancements (e.g., adding persistence, extending the gallery, or localizing copy), open an issue or submit a pull request.


```
