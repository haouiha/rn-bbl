# Products & Favorites

A small React Native app that fetches products from a public [products API](https://fakestoreapi.com/products), lets you browse and search them, and save favorites. Favorites are kept in global state and persist across app restarts.

## Screenshots

| Products | Product detail | Favorites | Favorite (modal) |
| --- | --- | --- | --- |
| ![Products list](docs/screenshots/products.png) | ![Product detail](docs/screenshots/product-detail.png) | ![Favorites](docs/screenshots/favorites.png) | ![Favorite modal](docs/screenshots/favorite-modal.png) |

## Features

- **Product list** — `FlatList` with image, title and price, **pull-to-refresh**, and a **debounced search** bar.
- **Product detail** — tap a product to open its detail screen (image, price, rating, category, description).
- **Favorites** — favorite/unfavorite from the detail screen; favorites live in a global store, show on their own tab, newest first, and **persist** to device storage.
- **Two ways to view a detail** — pushed screen from the Products tab; a slide-up **modal** from the Favorites tab.

## Tech stack

| Concern | Choice |
| --- | --- |
| Language | TypeScript |
| Navigation | React Navigation (bottom tabs + native stacks) |
| Data fetching / caching | TanStack React Query + Axios |
| Global state | Zustand (persisted via AsyncStorage) |
| Styling / theming | styled-components (themed) |
| Icons | react-native-vector-icons (Ionicons) |

## Project structure

The code is organized **feature-first**: each feature owns its data, hooks, components and screens, and exposes a public surface through an `index.ts` barrel. Shared, cross-feature code lives at the top level.

```text
src/
├── components/        # Shared UI (Price, SearchInput, StatusView, TabBarIcon)
├── hooks/             # Shared hooks (useDebouncedValue, useSearch)
├── lib/               # 3rd-party setup (axios client, react-query client)
├── navigation/        # Stacks, root tabs, typed navigation hooks
├── theme/             # Design tokens + styled-components typing
├── types/             # Ambient type declarations
└── features/
    ├── products/
    │   ├── api.ts             # Axios calls + Product type
    │   ├── api.sample.ts      # Sample data (offline/dev/tests)
    │   ├── hooks/             # React Query hooks (useProducts, useProduct)
    │   ├── components/        # ProductCard, ProductDetailView
    │   ├── screens/           # ProductList, ProductDetail
    │   └── index.ts           # Public barrel
    └── favorites/
        ├── store.ts           # Zustand store (persisted)
        ├── components/        # FavoriteButton, ProductDetailModal
        ├── screens/           # FavoritesScreen
        └── index.ts           # Public barrel
```

### Conventions

- Cross-feature imports go through the feature `index.ts` barrel; within a feature, imports are direct.
- Screens are wired by the navigator and are intentionally not exported from barrels (keeps the feature graph free of circular imports).
- All colors/spacing/typography come from `theme/theme.ts` and are read inside styled-components via `props.theme`.

## Setup

> Complete the [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) first (Node ≥ 22.11, JDK, Android Studio / Xcode).

1. **Install dependencies**

   ```sh
   yarn install
   ```

2. **iOS only — install pods**

   ```sh
   cd ios && pod install && cd ..
   ```

3. **Start Metro** (the JS bundler)

   ```sh
   yarn start
   ```

4. **Run the app** (in another terminal)

   ```sh
   yarn android
   # or
   yarn ios
   ```

> **Icons:** this app uses `react-native-vector-icons`. The icon fonts are bundled natively (Android via `fonts.gradle`, iOS via `Info.plist`), so after the first install you must do a **native rebuild** (`yarn android` / `yarn ios`) — a JS-only reload won't show the icons.

## Scripts

| Command | Description |
| --- | --- |
| `yarn start` | Start the Metro dev server |
| `yarn android` | Build & run on Android |
| `yarn ios` | Build & run on iOS |
| `yarn lint` | Run ESLint |
| `yarn test` | Run Jest tests |
| `npx tsc --noEmit` | Type-check the project |

## Notes

- After adding/removing files or changing native config, restart Metro with a clean cache: `yarn start --reset-cache`.
- Favorites are stored under the `favorites-storage` key in AsyncStorage.
