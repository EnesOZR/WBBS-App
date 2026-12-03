<p align="center">
  <img src="docs/banner.png" alt="Wireless Battery Status: battery levels of your wireless devices, right on the Windows taskbar." width="880">
</p>

<p align="center">
  <b>The battery level of your wireless mouse, headset and controller, always visible on the Windows taskbar.</b>
</p>

<p align="center">
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4">
  <img alt="Size under 1 MB" src="https://img.shields.io/badge/size-under%201%20MB-64748b">
  <img alt="Free" src="https://img.shields.io/badge/price-free-64748b">
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9P5PXP9CDGP7"><img alt="Get it from Microsoft" src="https://get.microsoft.com/images/en-us%20dark.svg" height="56"></a>
</p>

<p align="center">
  <a href="#get-started">Get started</a> ·
  <a href="#features">Features</a> ·
  <a href="#report-a-problem">Report a problem</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#faq">FAQ</a>
</p>

---

## Screenshots

<p align="center">
  <img src="docs/store-overview.png" alt="Headset, mouse, keyboard and game controller battery levels shown on the Windows taskbar." width="880">
</p>

<p align="center">
  <img src="docs/store-taskbar.png" alt="The Wireless Battery Status menu with four example devices and their battery levels, and the same levels on the taskbar." width="880">
</p>

<p align="center">
  <img src="docs/store-settings.png" alt="The compact menu with Settings open: taskbar indicator, diagnostics, language, low battery alert and theme." width="880">
</p>

## Features

<table>
  <tr><td><b>Every monitor</b></td><td>The battery levels sit next to the system tray on each taskbar.</td></tr>
  <tr><td><b>Charging state</b></td><td>A lightning bolt and blue text while a device charges over a cable connected to this PC.</td></tr>
  <tr><td><b>Alerts</b></td><td>A notice when a battery runs low (15% by default; choose a level or turn it off in the menu) and when charging is complete.</td></tr>
  <tr><td><b>Instant</b></td><td>Reacts within seconds when a device connects, disconnects or wakes up.</td></tr>
  <tr><td><b>Details</b></td><td>Point to or click a level: device name, level, how long the device has been on, and data source.</td></tr>
  <tr><td><b>Your names</b></td><td>Rename a device in the menu; the name is kept on this PC only.</td></tr>
  <tr><td><b>22 languages</b></td><td>English by default; change it from the menu. Light, dark or system theme.</td></tr>
  <tr><td><b>Updates</b></td><td>Delivered by the Microsoft Store.</td></tr>
</table>

> [!NOTE]
> A device must be connected to this PC to show its level. A wireless device that charges on its own charger, charging case or dock usually disconnects from the PC, so its level can't be shown until it reconnects. A device charging over a cable plugged into this PC stays visible, with its charging state.

## Get started

1. Install **Wireless Battery Status** from the [Microsoft Store](https://apps.microsoft.com/detail/9P5PXP9CDGP7).
2. On the first start, read and accept the license terms and the privacy policy.
3. The battery levels appear next to the system tray. Point to or click a level for details. Click the app's tray icon to open the menu.

> [!NOTE]
> Downloaded an earlier version (1.0.2 or older) from this page? It keeps working but no longer receives updates. Install the Microsoft Store version to stay up to date. To remove the old one, run `WirelessBatteryStatus.exe --uninstall`, then delete the `.exe` file.

## Report a problem

Something not working, or a device not showing? Choose **Report a problem** in the menu, or open an issue here:

- [Report a bug](https://github.com/EnesOZR/WirelessBatteryStatus/issues/new?template=bug_report.yml)
- [Request support for a device](https://github.com/EnesOZR/WirelessBatteryStatus/issues/new?template=device_request.yml)

Only read-only requests are sent to devices. Unknown devices are never sent any commands.

Found a security problem? Please report it privately, as described in [SECURITY.md](SECURITY.md).

## Privacy

Wireless Battery Status keeps a small amount of diagnostic data **on your PC** to help improve device support, including the brand and model of connected devices it cannot read yet. These files are never uploaded. To turn diagnostics off, clear **Save diagnostics on this PC** under **Settings** in the menu: the saved data is deleted at once.

**Anonymous statistics are optional.** The first-run dialog shows a box for them, ticked by default; clear it if you do not want them. While **Share anonymous statistics** is on (**Settings** in the menu), the app sends a short daily summary of app usage and device compatibility to the developer's Google Firebase project. Turning it off stops sending at once and deletes the random ID; turning it on again starts with a new one.

It does **not** collect your user name, computer name, Bluetooth device names, serial numbers, hardware IDs, MAC or Bluetooth addresses, file paths or raw device data. Read the full [privacy policy](PRIVACY.md).

<details>
<summary>What is stored</summary>
<br>

The files are kept in the app's private storage and are removed when you uninstall the app.

| File | Contents |
|---|---|
| `settings.ini` | Your settings |
| `inventory.json` | Hardware profile: CPU, graphics cards, RAM size, mainboard model, displays, Windows version and languages, app language, the battery devices it recognises (brand, model, USB IDs, how often reading worked or failed), peripherals, and devices it cannot read yet (brand, model, USB IDs, type). Entries unseen for 180 days are removed |
| `crashes\crash-*.json` | One report per crash: what happened and where, app version, uptime and a short hardware summary (up to 20 reports) |
| `error.log` | Short log of recoverable problems (up to 256 KB) |
| `statistics.json` | Only while anonymous statistics are on: the random statistics ID and the counts not sent yet |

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

Wireless Battery Status is free to use under its [license terms](LICENSE). It is not open source. Versions 1.0.2 and earlier were released under the GNU General Public License v3.0. The open-source components it includes are listed in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

<p align="center"><sub>Made by oz3R for Windows 10 and 11</sub></p>
