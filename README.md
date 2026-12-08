<h1 align="center">Cosmos</h1>

<p align="center">A dark Omarchy theme with six 8K views from the Nancy Grace Roman Space Telescope.</p>

<p align="center"><a href="https://github.com/tcballard/omarchy-badges"><img alt="Built for Omarchy: Theme" height="20" src="https://raw.githubusercontent.com/tcballard/omarchy-badges/75975e5b5bf75e7ede3764bcd2950046f7abfe2c/badges/v1/omarchy-theme.svg"></a></p>

![Six Cosmos wallpapers, showing Carina, Orion, the Milky Way core, the Large Magellanic Cloud, Fornax A and Abell 3128.](docs/wallpapers.jpg)

Violet marks the active selection against a near-black desktop. Blue and cyan pick out cool starlight, while amber and rose echo the dust in Carina and Orion.

The wallpaper set adapts [Roman’s first images](https://science.nasa.gov/mission/roman-space-telescope/first-images/), released by NASA with STScI and Caltech/IPAC. Each wallpaper is a 16:9, 8192 × 4608 enlargement with AI-reconstructed detail. [Image-processing credits and source acknowledgements](CREDITS.md).

## Install

On Omarchy, run the following command to install and apply Cosmos.

```sh
omarchy theme install https://github.com/tcballard/omarchy-theme-cosmos
```

Use `omarchy theme bg next` to cycle through the six wallpapers. The current Quattro installer derives the local directory name `theme-cosmos` from this repository URL.

## Development

Run `./tests/run` for the portable checks. [Desktop testing](docs/DEVELOPMENT.md) · [Theme layout](ARCHITECTURE.md) · [Live test record](docs/ACCEPTANCE.json).

Theme configuration and code are [MIT-licensed](LICENSE). Wallpaper sources and processing credits are listed in [CREDITS.md](CREDITS.md).
