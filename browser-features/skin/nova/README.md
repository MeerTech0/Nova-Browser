# Nova Mood Themes

Nova ships with five signature mood themes. Pick the vibe that matches your day — or write your own.

| Theme | File | Vibe |
|---|---|---|
| 🌌 Midnight | `themes/nova-midnight.css` | Deep navy + violet glow (default) |
| 🌇 Sunset | `themes/nova-sunset.css` | Warm amber + rose |
| 🌊 Ocean | `themes/nova-ocean.css` | Cyan + teal depths |
| 🌲 Forest | `themes/nova-forest.css` | Emerald + moss |
| ✨ Aurora | `themes/nova-aurora.css` | Animated northern lights |

## How to apply a mood

1. Open your Nova profile folder (`about:profiles` → profile folder).
2. Create a `chrome` folder inside it (if it doesn't exist).
3. Copy the theme file you want to `chrome/userChrome.css`.
4. Make sure `toolkit.legacyUserProfileCustomizations.stylesheets` is `true`
   (it is by default in Nova — check `about:config`).
5. Restart Nova. Done — your browser, your mood.

## Make your own

Every theme is built on the same CSS variables (`--nova-accent`, `--nova-bg`, …).
Copy any theme, change the variables, and you have a brand-new mood in minutes.
