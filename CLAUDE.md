# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Taro-based mini-program project (全国实时统计正在起飞的人数小程序) that supports multiple platforms including WeChat, Alipay, ByteDance (TikTok), Baidu, JD, QQ mini-programs, H5, React Native, and HarmonyOS Hybrid.

**Technology Stack:**
- Framework: Taro 4.1.9 with React 18
- Compiler: Webpack 5
- Styling: Sass/SCSS with pxtransform for responsive design
- Design Width: 750px (WeChat mini-program standard)

## Development Commands

### Development (Watch Mode)
```bash
# WeChat mini-program (primary platform)
npm run dev:weapp

# Other platforms
npm run dev:h5           # H5 web app
npm run dev:alipay       # Alipay mini-program
npm run dev:swan         # Baidu mini-program
npm run dev:tt           # ByteDance/TikTok mini-program
npm run dev:qq           # QQ mini-program
npm run dev:jd           # JD mini-program
npm run dev:harmony-hybrid  # HarmonyOS Hybrid
npm run dev:rn           # React Native
```

### Production Build
```bash
# WeChat mini-program
npm run build:weapp

# Other platforms follow same pattern
npm run build:h5
npm run build:alipay
# etc.
```

### Code Quality
The project uses Husky with commitlint to enforce conventional commit messages. All commits must follow the conventional commits specification.

## Project Structure

```
src/
├── app.js           # Root component with useLaunch lifecycle
├── app.config.js    # Global app configuration (pages, window settings)
├── app.scss         # Global styles
├── index.html       # H5 entry point
└── pages/           # Page components
    └── index/
        ├── index.jsx
        ├── index.config.js
        └── index.scss

config/
├── index.js         # Main Taro config (merges dev/prod)
├── dev.js           # Development-specific config
└── prod.js          # Production config with ES5 compilation
```

## Architecture Notes

### Taro Configuration System
The project uses `config/index.js` as the main configuration file, which dynamically merges environment-specific configs (dev.js or prod.js) based on NODE_ENV. Key configurations:

- **Multi-platform support**: Separate config sections for `mini` (mini-programs), `h5`, and `rn` platforms
- **Responsive design**: Uses `pxtransform` to convert px units based on `designWidth: 750`
- **Device ratios**: Configured for 640, 750, 375, and 828 screen widths
- **Output**: Builds to `dist/` directory (referenced in `project.config.json` as `miniprogramRoot`)

### App Entry Point
`src/app.js` is the root component that wraps all pages. It uses Taro's `useLaunch` lifecycle hook for initialization logic. Pages are rendered as children.

### Page Configuration
Each page can have:
- `.jsx` - Component logic (uses Taro's React hooks like `useLoad`)
- `.config.js` - Page-specific configuration (navigation bar, etc.)
- `.scss` - Page-specific styles

### Component System
- Import components from `@tarojs/components` (View, Text, etc.), not standard HTML elements
- Use Taro's lifecycle hooks (`useLoad`, `useLaunch`, etc.) instead of React's useEffect for page/app lifecycle events
- React 18 JSX transform is enabled (no need to import React in JSX files)

### Styling Conventions
- Use SCSS for styling
- Styles are processed by pxtransform automatically (750px design width)
- Global styles in `app.scss`, page-specific styles alongside components

### WeChat Mini-Program Specifics
The `project.config.json` is configured for WeChat DevTools with:
- Tourist appid (development mode)
- Output directory: `./dist`
- ES6 compilation disabled (handled by Taro/Webpack)
- No minification in project config (handled by Webpack in prod build)

## Environment Files
The project supports environment-specific configuration via `.env.*` files:
- `.env.development`
- `.env.test`
- `.env.production`

## Code Quality Tools
- **ESLint**: Uses `taro/react` preset with automatic React import disabled
- **Stylelint**: Standard configuration for SCSS
- **Commitlint**: Enforces conventional commits via Husky pre-commit hook
