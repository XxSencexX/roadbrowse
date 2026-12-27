# RoadBrowse

A small, open source browser companion and compatibility checker for people exploring web access around Apple CarPlay and Android Auto.

> **Platform reality:** CarPlay and Android Auto do not offer public APIs for projecting an unrestricted web browser. RoadBrowse runs as a regular browser app on the phone. It does not install into, unlock, or project onto either car display. Use it only while parked. This project does not bypass platform safeguards.

## What it does

- Opens a typed URL in a regular browser tab.
- Saves a small list of local favorite links in the browser.
- Reports whether the current device appears to be iOS, Android, or desktop and explains the supported integration boundary.
- Works offline after first load as an installable PWA.

## Run locally

Open `index.html` in a modern browser or serve this folder with any static file server. No build step or dependencies are required. For PWA install/offline behavior, serve over HTTPS or localhost.

## Safety and platform notes

The browser view is for use while the vehicle is parked. It is not designed for use on a moving vehicle's display. Android Auto and CarPlay app availability is controlled by their respective platform policies; this project does not claim certification or compatibility as an in-car app. A future supported integration would need to use platform-approved app categories and APIs.

## Contributing

Issues and pull requests are welcome. Keep platform claims accurate and preserve the parked-use guidance.

## License

MIT. See [LICENSE](LICENSE).
