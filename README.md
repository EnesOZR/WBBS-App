https://github.com/user-attachments/assets/51bb126c-b611-4596-a667-ea7ced6d7fe0

<p align="center">
  <b>The battery level of your wireless and Bluetooth mouse, keyboard, headset and controller, always visible on the Windows taskbar.</b>
</p>

<p align="center">
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4">
  <img alt="Download under 3 MB" src="https://img.shields.io/badge/download-under%203%20MB-64748b">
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

## Features

<table>
  <tr><td><b>Every monitor</b></td><td>The battery levels sit next to the system tray on each taskbar — choose which displays show it in <b>Settings › Displays</b>.</td></tr>
  <tr><td><b>Charging state</b></td><td>A bolt that fills while a device charges over a cable connected to this PC, a still green bolt at 100%, and a quiet "zZz" while a device sleeps.</td></tr>
  <tr><td><b>Alerts</b></td><td>A notice when a battery runs low (15% by default) and again when it is critical, and when charging is complete. Choose one level for all devices or one for each, or turn the alerts off, in the menu.</td></tr>
  <tr><td><b>Sounds</b></td><td>Choose one of four notification sounds or add up to four of your own (<code>.mp3</code>, <code>.wav</code>, <code>.m4a</code>), and set the volume. In a full-screen game a low battery can play the sound only, without a notification.</td></tr>
  <tr><td><b>Instant</b></td><td>Reacts within seconds when a device connects, disconnects or wakes up.</td></tr>
  <tr><td><b>Details</b></td><td>Point to or click a level: device name, level, how long the device has been on, and data source.</td></tr>
  <tr><td><b>Your names</b></td><td>Rename a device in the menu; the name is kept on this PC only.</td></tr>
  <tr><td><b>Your icons</b></td><td>Click a device's icon in the menu to choose one of 10 icons, or <b>Auto</b> for the automatic one.</td></tr>
  <tr><td><b>22 languages</b></td><td>English by default; change it from the menu. Light, dark or system theme.</td></tr>
  <tr><td><b>Updates</b></td><td>Delivered by the Microsoft Store. The app tells you when a new version is ready.</td></tr>
</table>

> [!NOTE]
> A device must be connected to this PC to show its level. A wireless device that charges on its own charger, charging case or dock usually disconnects from the PC, so its level can't be shown until it reconnects. A device charging over a cable plugged into this PC stays visible, with its charging state, if WBBS can read it over the cable. Some devices send no level over USB.

## Device support

Bluetooth devices of any brand whose level Windows shows, Xbox-compatible controllers and wireless devices that report their battery in the standard way work automatically. On top of that, more than 250 named models and brand-wide wireless support from 48 brands, including Logitech, Razer, SteelSeries, Corsair, HyperX and ASUS, are read directly over their 2.4 GHz receiver or cable. The list covers 73 brands A–Z, Bluetooth highlights such as Apple, Bose, JBL, Samsung and Sony included.

<p align="center">
  <img src="docs/images/1-battery-on-your-taskbar.jpg" alt="Wireless & Bluetooth Battery Status: battery levels of mouse, microphone, keyboard, pen, headset, earbuds and controller, right on the Windows taskbar." width="880">
</p>

**[See the full list of supported devices →](SUPPORTED_DEVICES.md)** (brands A–Z, searchable by model name)

## Get started

1. Install **Wireless & Bluetooth Battery Status** from the [Microsoft Store](https://apps.microsoft.com/detail/9P5PXP9CDGP7).
2. On the first start, read and accept the license terms and the privacy policy.
3. The battery levels appear next to the system tray. Point to or click a level for details. Click the app's tray icon to open the menu.

## Report a problem

Something not working, or a device not showing? Choose **Settings › Report a problem** in the menu, or open an issue here:

- [Report a bug](https://github.com/EnesOZR/WBBS-App/issues/new?template=bug_report.yml)
- [Request support for a device](https://github.com/EnesOZR/WBBS-App/issues/new?template=device_request.yml)
- [Ask a question](https://github.com/EnesOZR/WBBS-App/issues/new?template=usage_help.yml)

The app never changes persistent device settings (such as DPI, lighting, macros or profiles) and never sends commands to unrecognized devices. It communicates with supported devices solely to retrieve their battery status. This includes temporary protocol-level session handshakes, link wake requests, or standard status and extended reporting modes where the device's protocol requires them.

Found a security problem? Please report it privately, as described in [SECURITY.md](SECURITY.md).

## Privacy

Wireless & Bluetooth Battery Status keeps a small amount of diagnostic data **on your PC** to help improve device support, including the brand and model of connected devices it cannot read yet. These files are never uploaded, and local inventory and telemetry state files are protected with the Windows Data Protection API (DPAPI). To turn diagnostics off, clear **Local diagnostics** (**Save diagnostics on this PC** up to version 1.1.4) under **Settings › Data** in the menu: the saved data is deleted at once.

**Optional technical statistics & daily diagnostic summaries are OFF by default.** The sharing box is unchecked by default. Version 1.1.4 asks everyone again, and sharing stays off until you opt in. Sharing is asked again only when the kind of data, its purpose or the category of its recipients changes. Your choice does not affect battery monitoring features, though opting in is the best way to help improve device compatibility and app reliability. When enabled, the app uses random pseudonymous IDs (no name, email or account) to share three kinds of technical data: **device compatibility** (device models, battery-reading outcomes and level trends, never the battery percentage, short technical descriptions of device interfaces and weekly display/taskbar summaries), **reliability** (daily numeric diagnostic summaries with read counters and scrubbed crash sites) and **active use** (app version, app language, distribution channel and Windows generation at most once a day under an ID of its own, which the server deletes when you opt out). The data is never sold and never used for user profiling or personalized ad tracking. It is processed for the developer by reputable third-party cloud database, hosting and diagnostic infrastructure providers. Both options can be toggled independently at any time in **Settings › Data**. Device support requests are separate: they work with sharing turned off, never turn it on, and are sent only after you can view the full report and confirm it.

It does **not** send your user name, computer name, Bluetooth device names you set (local files on your PC may contain them), serial numbers, hardware IDs, MAC or Bluetooth addresses, file paths or raw device data. The one exception for raw device data is a device support report that you confirm yourself: it holds the device's own answers, and you can read them before you send it. Read the full [privacy policy](PRIVACY.md).

<details>
<summary>What is stored</summary>
<br>

The files are kept in the app's private storage and are removed when you uninstall the app.

| File | Contents |
|---|---|
| `settings.ini`, `settings.ini.bak` | Your settings, including the notification sound and its volume, and a copy used if the first file is damaged |
| `receivers.json` | Only after two receivers of one model were plugged in together (from version 1.1.4): their USB IDs and a one-way code for each so both keep separate names and settings. Never sent |
| `sounds\custom-*.wav` | Only if you add your own notification sounds: up to 4 converted copies. Never sent |
| `inventory.json` | Displays, Windows version and languages, app language, recognised battery devices and their read counts, and basic information about other peripherals. Entries unseen for 180 days are removed |
| `crashes\crash-*.json`, `crashes\last` | One report per crash: what happened and where, app version, uptime, a short hardware summary and the last 20 lines of `error.log` (up to 20 reports). With diagnostics off, the Store version (from 1.1.4) writes an empty `crashes\last` marker and deletes it on next start |
| `error.log` | Short log of recoverable problems and of devices that appear or disappear, by type and USB ID (up to version 1.1.3 with their names; up to 256 KB) |
| `weekly-statistics.json`, `weekly-crash.mark` | Only with sharing enabled: pending weekly device and placement summaries and the timestamp up to which crashes were counted (up to version 1.1.3 also pseudonymous account credentials) |
| `device-health.json` | Only with sharing enabled: per-model battery read outcomes and pending health updates |
| `support-queue.json`, `support-account.json` | Up to 10 confirmed support requests waiting for retry (for up to 14 days). `support-account.json` exists only up to version 1.1.3; version 1.1.4 keeps only the account ID until records are linked, then deletes it |
| `diagnostics-delivery.json` | Only with daily diagnostic summaries enabled: pending daily numeric summary (up to version 1.1.3 also separate pseudonymous account credentials) |
| `*-key-*.json`, `*-account-*.json` | Only after an optional record or a support report was sent: a random ID for each kind of record, without name, email or password. Opting out deletes the files of that option |
| `route-state.json` | When a server may be asked again. Holds nothing about you |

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

No. It runs in the background with little memory and processor use. Wireless devices are asked for their level only every few minutes, more often while they charge or run low, and right away when one connects or you open the menu. Mice and keyboards are left asleep while you are away.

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

Wireless & Bluetooth Battery Status is free to use under its [license terms](LICENSE). The open-source components it includes are listed in [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

<p align="center"><sub>Made by oz3R for 💜</sub></p>
