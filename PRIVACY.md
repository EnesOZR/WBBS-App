# Privacy Policy

**Wireless Battery Status**, published by oz3R
Effective date: 3 December 2026

## Summary

- Wireless Battery Status does not collect, sell or share personal data.
- It keeps a small amount of technical data on your PC, to diagnose problems and to add support for more devices. These files are never uploaded.
- **Anonymous statistics are optional.** The first-run dialog shows a box for them that is ticked by default; clear it before accepting if you do not want them. While they are on, the app sends a short daily summary of app usage and device compatibility (section 5). You can turn them off at any time.
- The app has no account, no advertising and no tracking across apps or websites.
- You can turn diagnostic data off at any time; the saved files are then deleted at once.

## 1. Data stored on your PC

The app keeps these files in its own private app storage, which Windows removes when you uninstall the app. (Versions 1.0.2 and earlier, downloaded from GitHub, used `%LOCALAPPDATA%\Wireless Battery Status\`.)

| File | Contents | Purpose |
|---|---|---|
| `settings.ini` | Your settings: language, theme, low battery level, hidden devices, names you give your devices, taskbar indicator, startup, diagnostics and statistics on or off, and the version of the license terms you accepted | To remember your choices |
| `inventory.json` | Hardware and software profile (see section 2) | To diagnose problems and add device support |
| `crashes\crash-*.json` | What went wrong and where in the app, app version, running time and a short hardware summary. Up to 20 reports | To fix crashes |
| `error.log` | Short notes about recoverable problems. Up to 256 KB | To fix problems |
| `statistics.json` | Only while anonymous statistics are on: the random statistics ID and the counts of the current day that are not sent yet (section 5) | To add counts up before sending them once a day |

## 2. Diagnostic data on your PC

`inventory.json` contains:

- **Computer:** processor model and core count, graphics card model and memory, RAM size, mainboard and PC model, display resolution, refresh rate and scaling.
- **Windows:** edition, version and build; display language, region format and keyboard layouts.
- **App:** version, distribution channel (Microsoft Store, or GitHub for earlier versions), selected language, first start time and number of starts.
- **Supported devices:** for each wireless device the app recognises, its name, type, brand, USB vendor and product ID, the method used to read it, how many readings gave a battery level and how many did not, whether charging or a full charge was ever reported, and the first and last time it was seen.
- **Devices not supported yet:** for connected devices the app cannot read yet, the brand, model name, USB vendor and product ID, device type and HID report layout.
- **Peripherals:** names and USB IDs of connected input devices.

Entries not seen for 180 days are deleted automatically. The list of unsupported devices holds at most 100 entries.

`inventory.json`, crash reports and `error.log` stay on your PC. The app never uploads them. You can attach them to a problem report yourself.

## 3. What is not collected

The app does **not** collect, store or send:

- your name, user name, computer name or email address
- names of Bluetooth devices (you or Windows may have set them) or names you give your devices
- serial numbers, hardware IDs (HWID) or other identifiers that point to one specific device or PC
- MAC or Bluetooth addresses
- your location
- file and folder paths (paths in crash reports are masked)
- raw data exchanged with your devices
- the contents of your files, what you type, your browsing or anything else you do on your PC

## 4. Your choices

- **Turn diagnostics off:** open the menu from the tray icon and clear **Save diagnostics on this PC** under **Settings**. The app deletes `inventory.json` and all crash reports at once and stops writing them. Turn it on again from the same menu.
- **Anonymous statistics:** chosen with the box in the first-run dialog (ticked by default) and changed at any time with **Share anonymous statistics** under **Settings** in the tray menu. Clearing it stops sending at once and deletes `statistics.json` with the counts not yet sent.
- **New statistics ID:** turning **Share anonymous statistics** off deletes the random ID with the counts not yet sent; turning it on again creates a new ID. Data sent later cannot be linked to data sent before.
- **Delete everything on your PC:** uninstall the app in **Settings › Apps**. Windows removes all of its data. For versions 1.0.2 and earlier downloaded from GitHub, run `WirelessBatteryStatus.exe --uninstall`, or delete the folder `%LOCALAPPDATA%\Wireless Battery Status\`.

## 5. Anonymous statistics (optional)

**You choose before anything is sent.** The first-run dialog shows a box for the statistics, ticked by default. If you clear it before accepting, nothing is sent.

**Why:** to see which device models work, which readers fail or time out, which devices people want supported next, and whether the app runs reliably and light on resources.

**How:** the app adds counts up on your PC during one day (UTC). After the day ends it sends a short summary of that day to Google Analytics; once a week it sends the detailed report of the past days to Cloud Firestore. It does not send anything per battery reading. If sending fails, it tries again at most once an hour; counts older than 14 days are dropped.

**What is sent:**

- **App and system:** app version, Windows build number, app language, and a random statistics ID. The ID is created from the system's random number generator, not from your hardware, and you can replace it (section 4).
- **Usage:** number of app starts and crashes that day; the app's own processor use (average and highest, in percent) and memory use (average and highest, in MB), measured once an hour.
- **Devices the app reads**, for each model: brand, device type, USB vendor and product ID, the model name stored in the device's firmware (not for Bluetooth devices), the reader and protocol used, connection type (USB cable or receiver, Bluetooth, or Xbox controller interface), the HID interfaces used (interface number, usage page and usage), how many reads gave a battery level or a charging state, how many failed, timeouts and standard error codes, and average and 95th-percentile response time.
- **Devices not supported yet:** brand, device type, USB vendor and product ID, the model name stored in the device's firmware (none for Bluetooth devices), connection type and HID interfaces. Only peripherals in the app's scope (mice, keyboards, headsets, controllers and similar) are included, never a full list of your hardware.

Nothing from section 3 is ever sent, and neither are the files in section 2.

**Where:** the data goes to the developer's Google Firebase project:

- **Google Analytics for Firebase** receives the daily usage summary and one short event per device, for statistics. Event-level data is kept for 2 months; Google Analytics keeps its aggregated reports.
- **Cloud Firestore** receives the detailed report once a week, one record per statistics ID and week. Records are grouped by month; the developer deletes each month's records once they are 6 months old, so no record is kept longer than 7 months. Records can only be created; the app cannot read, change or list them.

Google processes this data as a service provider for the developer; see [How Google uses information from apps that use its services](https://policies.google.com/technologies/partner-sites) and the [Firebase privacy information](https://firebase.google.com/support/privacy). As with any internet connection, Google's servers see your IP address; Google Analytics may use it to derive an approximate location such as the country. The app does not add your IP address or location to the data.

**Who can see it:** only the developer, oz3R, through the Firebase console. The data is never sold, never used for advertising and never combined with other data to identify you. The app sends only the statistics above; it has no website or other app whose Google Analytics data these could be linked with.

**Your choice:** nothing is sent before you have seen the first-run dialog. It has a separate box for the statistics, ticked by default, which names what is sent and to whom and links to this policy. Clear it before accepting and nothing is sent; you can accept the license terms with the box cleared. You can change your choice at any time with **Share anonymous statistics** in the tray menu. Turning it off stops sending at once and deletes the counts not yet sent; it does not affect statistics sent before.

**Legal basis:** your choice in the first-run dialog, which you can change at any time in the tray menu. The statistics are designed to contain no personal data; your choice covers them in any case, including the IP address Google's servers see when they are sent.

**Responsible party and service provider:** oz3R, the developer, decides what is collected and why. Google LLC (and Google Ireland Limited for users in the European Economic Area and Switzerland) processes the data on oz3R's behalf as a service provider, under the [Google Analytics terms](https://marketingplatform.google.com/about/analytics/terms/us/) and the [Firebase data processing terms](https://firebase.google.com/terms/data-processing-terms).

**International transfer:** Google may process the data in countries other than yours, including the United States. Google protects such transfers with the safeguards in its data processing terms, such as the European Commission's Standard Contractual Clauses.

**Your rights:** where data protection law applies to you, you can ask for access to, correction or deletion of data about you, object to or restrict its processing, and turn the statistics off at any time (section 4). Because the statistics contain no name, address or other identifier, oz3R cannot find them by person; turning statistics off (section 4) ends any link between you and data already sent. You can also complain to your data protection authority (in Türkiye, the Personal Data Protection Authority, KVKK).

## 6. Network access

- **Anonymous statistics:** only while you have them turned on, the app connects to `www.google-analytics.com` and `firestore.googleapis.com` over HTTPS, about once a day (section 5).
- **Updates:** when the app starts, it asks Windows' Microsoft Store service whether a newer version is available, and shows a notice in the menu if so. If you choose to update, the Store downloads and installs it; otherwise the app opens its Store page. The request is made and handled by the Microsoft Store under Microsoft's privacy statement; the app adds no data of its own.
- **Otherwise the app does not connect to the internet.**
- **Versions 1.0.2 and earlier from GitHub:** these connected only to GitHub (`api.github.com`, `github.com` and GitHub's download servers) to check for new versions. Those requests contained no personal data. GitHub can see your IP address, as with any website; see the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- **Report a problem:** this menu item opens the project's GitHub issue page in your web browser. The app itself sends nothing. Anything you write there is public and is handled by GitHub.

## 7. Devices

The app reads the battery level and charging state of your wireless devices. It sends only read-only requests to devices it supports, never changes their settings, and never sends commands to unknown devices.

## 8. Children

The app collects no personal data from anyone, including children.

## 9. Changes to this policy

When this policy changes, the effective date above is updated and the new version is published at https://github.com/EnesOZR/WirelessBatteryStatus/blob/main/PRIVACY.md. The app shows changed terms before you continue to use it.

## 10. Contact

- Questions about this policy: [open an issue](https://github.com/EnesOZR/WirelessBatteryStatus/issues). The statistics contain nothing that identifies you, so they cannot be looked up by person; to end any link to data sent before, turn statistics off (section 4).
- Security problems: report them privately as described in [SECURITY.md](https://github.com/EnesOZR/WirelessBatteryStatus/blob/main/SECURITY.md).
