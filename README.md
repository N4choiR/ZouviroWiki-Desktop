# ZouviroWiki for Desktop

[ZouviroWiki](https://github.com/N4choiR/ZouviroWiki-Desktop) is a desktop application dedicated to providing comprehensive and accessible information about video games.

It brings the ZouviroWiki experience to desktop environments, providing organized game information through a clean and intuitive interface.

This repository contains the official source code for ZouviroWiki Desktop.

## Development Status

**ZouviroWiki Desktop is currently under active development and is not yet complete.**

Features and functionality are still being implemented, and the application is not ready for its official release.

## Applications

ZouviroWiki provides dedicated wiki applications for different games. Each application includes carefully organized content and information specific to its game.

The first application is dedicated to **Counter-Strike 2**.

The desktop and Android versions are designed to maintain consistent wiki content and information.

## Features

- Organized game information and categories.
- Search through wiki content.
- Detailed game content and guides.
- Favorites and personal library.
- Clean and intuitive desktop interface.
- Consistent content with the Android version.

## Technology Stack

- React
- TypeScript
- Tauri 2
- Rust
- Vite
- Tailwind CSS

## Project Architecture

- `src/` — Application source code.
- `src/features/wiki/` — Wiki functionality and pages.
- `src/app/` — Application routing and layout.
- `public/wikis/` — Wiki content and assets.
- `src-tauri/` — Native desktop application and configuration.

## Development

The project uses Node.js, npm, and Rust.

To explore and run the source code locally:

```bash
git clone https://github.com/N4choiR/ZouviroWiki-Desktop.git
cd ZouviroWiki-Desktop
npm install
npm run tauri dev
```

## License

See the [LICENSE](LICENSE) file for licensing information.
