<h1 align="center">Cosmos</h1>

<p align="center">A dark Omarchy theme with six 4K views from the Nancy Grace Roman Space Telescope.</p>

<p align="center"><a href="https://github.com/tcballard/omarchy-badges"><img alt="Built for Omarchy: Theme" height="20" src="https://raw.githubusercontent.com/tcballard/omarchy-badges/75975e5b5bf75e7ede3764bcd2950046f7abfe2c/badges/v1/omarchy-theme.svg"></a></p>

![Cosmos running on Omarchy with the Carina Nebula Complex wallpaper.](preview.webp)

![Six Cosmos wallpapers, showing Carina, Orion, the Milky Way core, the Large Magellanic Cloud, Fornax A and Abell 3128.](docs/wallpapers.jpg)

Violet marks the active selection against a near-black desktop. Blue and cyan pick out cool starlight, while amber and rose echo the dust in Carina and Orion.

The wallpaper set adapts [Roman’s first images](https://science.nasa.gov/mission/roman-space-telescope/first-images/), released by NASA with STScI and Caltech/IPAC. The six default wallpapers are 3840 × 2160 WebP images (quality 88), derived from the AI-assisted enlargements. Together they take up 15.0 MB. [Image-processing credits and source acknowledgements](CREDITS.md).

![Cosmos running on Omarchy with the Orion Nebula wallpaper.](docs/orion-desktop.webp)

## Install

For a lightweight first install, clone only the current edition and apply it on Omarchy.

```sh
git clone --depth 1 https://github.com/tcballard/omarchy-theme-cosmos "$HOME/.config/omarchy/themes/theme-cosmos" &&
  omarchy theme set theme-cosmos
```

Use `omarchy theme bg next` to cycle through the wallpapers. The standard `omarchy theme install https://github.com/tcballard/omarchy-theme-cosmos` command also works and downloads the repository history.

## Optional 8K lossless edition

All six original 8192 × 4608 lossless WebP wallpapers are available [individually](https://github.com/tcballard/omarchy-theme-cosmos/tree/d3e9c847daa0f228bb1ba6c0c761e59d234eca09/backgrounds) or in the [complete 8K theme ZIP](https://github.com/tcballard/omarchy-theme-cosmos/archive/d3e9c847daa0f228bb1ba6c0c761e59d234eca09.zip). To use a favourite alongside the 4K set, save it in `~/.config/omarchy/backgrounds/theme-cosmos/`. Omarchy includes that folder when cycling backgrounds.

## Development

Run `./tests/run` for the portable checks. [Desktop testing](docs/DEVELOPMENT.md) · [Theme layout](ARCHITECTURE.md) · [Live test record](docs/ACCEPTANCE.json).

Theme configuration and code are [MIT-licensed](LICENSE). Wallpaper sources and processing credits are listed in [CREDITS.md](CREDITS.md).
