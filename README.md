<p align="center">
  <img src="docs/images/banner.png" alt="Wireless & Bluetooth Battery Status: battery levels of your wireless devices, right on the Windows taskbar." width="880">
</p>

<p align="center">
  <b>The battery level of your wireless and Bluetooth mouse, keyboard, headset and controller, always visible on the Windows taskbar.</b>
</p>

<p align="center">
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4">
  <img alt="Size under 3 MB" src="https://img.shields.io/badge/size-under%203%20MB-64748b">
  <img alt="Free" src="https://img.shields.io/badge/price-free-64748b">
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9P5PXP9CDGP7"><img alt="Get it from Microsoft" src="https://get.microsoft.com/images/en-us%20dark.svg" height="56"></a>
</p>

<p align="center">
  <a href="#get-started">Get started</a> ·
  <a href="#features">Features</a> ·
  <a href="#device-support">Device support</a> ·
  <a href="#report-a-problem">Report a problem</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#faq">FAQ</a>
</p>

---

## Screenshots

<p align="center">
  <img src="docs/images/store-overview.png" alt="Headset, mouse, keyboard and game controller battery levels shown on the Windows taskbar." width="880">
</p>

<p align="center">
  <img src="docs/images/store-taskbar.png" alt="The Wireless & Bluetooth Battery Status menu with four example devices and their battery levels, and the same levels on the taskbar." width="880">
</p>

<p align="center">
  <img src="docs/images/store-settings.png" alt="The compact menu of an earlier version with Settings open: taskbar indicator, diagnostics, language, low battery alert and theme." width="880">
</p>

## Features

<table>
  <tr><td><b>Every monitor</b></td><td>The battery levels sit next to the system tray on each taskbar — choose which displays show it in <b>Settings › Displays</b>.</td></tr>
  <tr><td><b>Charging state</b></td><td>A lightning bolt and blue text while a device charges over a cable connected to this PC.</td></tr>
  <tr><td><b>Alerts</b></td><td>A notice when a battery runs low (15% by default) and again when it is critical, and when charging is complete. Choose one level for all devices or one for each, or turn the alerts off, in the menu.</td></tr>
  <tr><td><b>Instant</b></td><td>Reacts within seconds when a device connects, disconnects or wakes up.</td></tr>
  <tr><td><b>Details</b></td><td>Point to or click a level: device name, level, how long the device has been on, and data source.</td></tr>
  <tr><td><b>Your names</b></td><td>Rename a device in the menu; the name is kept on this PC only.</td></tr>
  <tr><td><b>Your icons</b></td><td>Click a device's icon in the menu to choose one of 11 icons, or <b>Auto</b> for the automatic one.</td></tr>
  <tr><td><b>22 languages</b></td><td>English by default; change it from the menu. Light, dark or system theme.</td></tr>
  <tr><td><b>Updates</b></td><td>Delivered by the Microsoft Store. The app tells you when a new version is ready.</td></tr>
</table>

> [!NOTE]
> A device must be connected to this PC to show its level. A wireless device that charges on its own charger, charging case or dock usually disconnects from the PC, so its level can't be shown until it reconnects. A device charging over a cable plugged into this PC stays visible, with its charging state.

## Device support

Bluetooth devices of any brand whose level Windows shows, Xbox-compatible controllers and wireless devices that report their battery in the standard way work automatically. On top of that, close to 200 named models and brand-wide wireless support from more than 30 brands, including Logitech, Razer, SteelSeries, Corsair, HyperX and ASUS, are read directly over their 2.4 GHz receiver or cable. The list covers almost 60 brands A–Z, Bluetooth highlights such as Apple, Bose, JBL, Samsung and Sony included.

**[See the full list of supported devices →](SUPPORTED_DEVICES.md)** (brands A–Z, searchable by model name)

## Get started

1. Install **Wireless & Bluetooth Battery Status** from the [Microsoft Store](https://apps.microsoft.com/detail/9P5PXP9CDGP7).
2. On the first start, read and accept the license terms and the privacy policy.
3. The battery levels appear next to the system tray. Point to or click a level for details. Click the app's tray icon to open the menu.

## Report a problem

Something not working, or a device not showing? Choose **Report a problem** in the menu, or open an issue here:

- [Report a bug](https://github.com/EnesOZR/WBBS-App/issues/new?template=bug_report.yml)
- [Request support for a device](https://github.com/EnesOZR/WBBS-App/issues/new?template=device_request.yml)

The app never changes persistent device settings (such as DPI, lighting, macros or profiles) and never sends commands to unrecognized devices. It communicates with supported devices solely to retrieve their battery status. This includes temporary protocol-level session handshakes, link wake requests, or standard status and extended reporting modes where the device's protocol requires them.

Found a security problem? Please report it privately, as described in [SECURITY.md](SECURITY.md).

## Privacy

Wireless & Bluetooth Battery Status keeps a small amount of diagnostic data **on your PC** to help improve device support, including the brand and model of connected devices it cannot read yet. These files are never uploaded, and local inventory and telemetry state files are protected with the Windows Data Protection API (DPAPI). To turn diagnostics off, clear **Save diagnostics on this PC** under **Settings › Data** in the menu: the saved data is deleted at once.

**Optional technical statistics & daily diagnostic summaries are OFF by default.** The sharing box is unchecked by default, also when an update shows revised terms: after such an update, sharing stays off until you opt in again. Your choice does not affect battery monitoring features, though opting in is the best way to help improve device compatibility and app reliability. When enabled, the app uses a random pseudonymous installation ID (no name, email or account) to share device models, battery-reading outcomes and level trends (never the battery percentage), short technical descriptions of device interfaces, weekly grouped display/taskbar summaries, daily numeric diagnostic summaries (read counters and scrubbed crash sites), and periodic active-usage pings. The data goes to Google Firebase and Google Analytics, or to a fallback store hosted by Supabase where Firebase is blocked. Both options can be toggled independently at any time in **Settings › Data**. Manual device support reports are a separate choice with a full preview before sending.

It does **not** collect your user name, computer name, Bluetooth device names you set, serial numbers, hardware IDs, MAC or Bluetooth addresses, file paths or raw device data. Read the full [privacy policy](PRIVACY.md).

<details>
<summary>What is stored</summary>
<br>

The files are kept in the app's private storage and are removed when you uninstall the app.

| File | Contents |
|---|---|
| `settings.ini`, `settings.ini.bak` | Your settings, and a copy used if the first file is damaged |
| `inventory.json` | Displays, Windows version and languages, app language, recognised battery devices and their read counts, and basic information about other peripherals. Entries unseen for 180 days are removed |
| `crashes\crash-*.json` | One report per crash: what happened and where, app version, uptime and a short hardware summary (up to 20 reports) |
| `error.log` | Short log of recoverable problems (up to 256 KB) |
| `weekly-statistics.json` | Only with sharing enabled: pending weekly device and placement summaries and anonymous Firebase account credentials |
| `device-health.json` | Only with sharing enabled: per-model battery read outcomes and pending health updates |
| `support-account.json` | Only after a confirmed support report: separate anonymous account used to count one vote per installation |
| `diagnostics-delivery.json` | Only with daily diagnostic summaries enabled: pending daily numeric summary and separate anonymous account credentials |
| `supabase-key-*.json` | Only after an optional record or a support report had to use the fallback store: one random key for each kind of record |
| `route-state.json` | Whether Firebase was found blocked and until when. No personal data |

</details>

## FAQ

<details>
<summary><b>My Bluetooth headset doesn't appear</b></summary>
<br>

The app shows a Bluetooth device when Windows itself reports its battery level, under **Settings › Bluetooth & devices**. Headsets report it through the Hands-free profile. If "Hands-free Telephony" is turned off for the headset (**Control Panel › Devices and Printers › your headset › Services**), Windows has no level to show. Disconnected devices are hidden on purpose.

</details>

<details>
<summary><b>Does it slow down my PC or games?</b></summary>
<br>

No. It runs in the background with little memory and processor use. Devices are read once a minute, and right away when one connects.

</details>

<details>
<summary><b>How do I stop it starting with Windows?</b></summary>
<br>

Turn it off in **Settings › Apps › Startup**.

</details>

<details>
<summary><b>How do I uninstall it?</b></summary>
<br>

Uninstall it in **Settings › Apps**. Windows removes all of its data.

</details>

## Roadmap

- Support for more wireless receivers
- Battery history and time-remaining estimate

See [CHANGELOG.md](CHANGELOG.md) for release notes.

## License

Copyright © 2026 oz3R. All rights reserved.

Wireless & Bluetooth Battery Status is free to use under its [license terms](LICENSE). It is not open source. Versions 1.0.2 and earlier were released under the GNU General Public License v3.0. The open-source components it includes are listed in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

<p align="center"><sub>Made by oz3R for 💜</sub></p>
