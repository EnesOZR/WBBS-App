# Privacy Policy

**Wireless Battery Status**, published by oz3R
Effective date: 2 December 2026

## Summary

- Wireless Battery Status does not collect, sell or share personal data.
- It keeps a small amount of technical data on your PC, to diagnose problems and to add support for more devices.
- **This version uploads nothing.** Automatic sending of diagnostic data is part of the diagnostics setting but switched off (see section 5).
- The app has no account, no advertising and no tracking.
- You can turn diagnostic data off at any time; the saved data is then deleted at once.

## 1. Data stored on your PC

The app keeps these files in its own private app storage, which Windows removes when you uninstall the app. (Versions 1.0.2 and earlier, downloaded from GitHub, used `%LOCALAPPDATA%\Wireless Battery Status\`.)

| File | Contents | Purpose |
|---|---|---|
| `settings.ini` | Your settings: language, theme, low battery level, hidden devices, names you give your devices, taskbar indicator, startup, diagnostics on or off, and the version of the license terms you accepted | To remember your choices |
| `inventory.json` | Hardware and software profile (see section 2) | To diagnose problems and add device support |
| `crashes\crash-*.json` | What went wrong and where in the app, app version, running time and a short hardware summary. Up to 20 reports | To fix crashes |
| `error.log` | Short notes about recoverable problems. Up to 256 KB | To fix problems |

## 2. Diagnostic data

`inventory.json` contains:

- **Computer:** processor model and core count, graphics card model and memory, RAM size, mainboard and PC model, display resolution, refresh rate and scaling.
- **Windows:** edition, version and build; display language, region format and keyboard layouts.
- **App:** version, distribution channel (Microsoft Store, or GitHub for earlier versions), selected language, first start time and number of starts.
- **Supported devices:** for each wireless device the app recognises, its name, type, brand, USB vendor and product ID, the method used to read it, how many readings gave a battery level and how many did not, whether charging or a full charge was ever reported, and the first and last time it was seen. This shows which models work reliably and which need fixing.
- **Devices not supported yet:** for connected devices the app cannot read yet, the brand, model name, USB vendor and product ID, device type and HID report layout. This tells which devices to support next.
- **Peripherals:** names and USB IDs of connected input devices.

Entries not seen for 180 days are deleted automatically. The list of unsupported devices holds at most 100 entries.

## 3. What is not collected

The app does **not** collect or store:

- your name, user name, computer name or email address
- serial numbers or other hardware identifiers that point to one specific device
- MAC or Bluetooth addresses
- your location or IP address (when sending is switched on in a later version, the receiving server sees your IP address, as with any internet connection; section 5)
- the contents of your files, or file and folder paths (paths in crash reports are masked)
- what you type, your browsing or anything else you do on your PC

## 4. Your choices

- **Turn diagnostics off:** open the menu from the tray icon and clear **Save diagnostics on this PC** under **Settings**. The app deletes `inventory.json` and all crash reports at once, stops writing them, and will never send them. Turn it on again from the same menu.
- **Delete everything:** uninstall the app in **Settings › Apps**. Windows removes all of its data. For versions 1.0.2 and earlier downloaded from GitHub, run `WirelessBatteryStatus.exe --uninstall`, or delete the folder `%LOCALAPPDATA%\Wireless Battery Status\`.

## 5. Sharing

**This version sends nothing.** It contains no code that uploads your data.

Automatic sending is part of the **Save diagnostics on this PC** setting, which is on by default. It is switched off in this version, and the file records this (`sharing.sending_active` is `false`). A later version may turn it on, so that the diagnostic data in section 2 and crash reports are sent to the developer, oz3R, to check which device models work and to fix problems. Before that version is released:

1. this policy is updated with what is sent, where it is sent, how long it is kept and who can see it,
2. the release notes of that version say that sending starts, and
3. turning **Save diagnostics on this PC** off stops sending at once and deletes the local files.

Data is never sold or used for advertising. You can also attach these files to a problem report yourself.

## 6. Network access

- **The app:** this version does not connect to the internet. Updates are delivered by the Microsoft Store. A later version may connect to send diagnostic data while that setting is on (section 5).
- **Versions 1.0.2 and earlier from GitHub:** these connected only to GitHub (`api.github.com`, `github.com` and GitHub's download servers) to check for new versions. Those requests contained no personal data. GitHub can see your IP address, as with any website; see the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- **Report a problem:** this menu item opens the project's GitHub issue page in your web browser. The app itself sends nothing. Anything you write there is public and is handled by GitHub.

## 7. Devices

The app reads the battery level and charging state of your wireless devices. It sends only read-only requests to devices it supports, never changes their settings, and never sends commands to unknown devices.

## 8. Children

The app collects no personal data from anyone, including children.

## 9. Changes to this policy

When this policy changes, the effective date above is updated and the new version is published at https://github.com/EnesOZR/WirelessBatteryStatus/blob/main/PRIVACY.md. The app shows changed terms before you continue to use it.

## 10. Contact

- Questions about this policy: [open an issue](https://github.com/EnesOZR/WirelessBatteryStatus/issues).
- Security problems: report them privately as described in [SECURITY.md](https://github.com/EnesOZR/WirelessBatteryStatus/blob/main/SECURITY.md).
