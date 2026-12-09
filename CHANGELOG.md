# Changelog

## 1.0.4

### Name and menu
- Renamed the app to **Wireless & Bluetooth Battery Status** (existing settings and Microsoft Store updates carry over automatically).
- Grouped privacy and diagnostics options into a dedicated **Settings › Data** submenu.
- All submenus now open and close with a click instead of on hover; long menu items scroll smoothly from left to right; the Language submenu displays all 22 languages in full.

### Devices
- Fixed wireless Razer peripheral detection alongside Razer Synapse 4, including **Razer Basilisk V4 Pro**, **Razer Mouse Dock V2 Pro**, and **Razer BlackShark V3 Pro**.
- New wireless mice: ATK / VXE, Kysona, Pulsar, Hator Pulsar 3 Wireless, Redragon, Attack Shark, Glorious, LAMZU, G-Wolves, Hitscan, WLMouse, VAXEE, Endgame Gear, ZOWIE and Finalmouse.
- New wireless headsets: ASTRO A50 / A20, Turtle Beach Stealth 700 Gen 3, Audeze Maxwell and Poly headsets on the BT600 adapter.
- More HyperX, Razer, Corsair, SteelSeries, ASUS, Logitech (including PRO X3 SUPERSTRIKE wired) and Jabra models.

### Taskbar indicator
- Choose which displays show the indicator (**Settings › Displays**).
- Levels appear sooner: a slow device no longer holds back the others.
- Device and charging icons stay steady when a device misses one reading.
- The tooltip shows the running time and uses the app's light or dark colours.
- Fixed the first-run taskbar hint on Windows 10 when the tray icon is hidden inside the overflow chevron (`^`), and improved vertical/RTL taskbar placement.

### Privacy, security and optional statistics
- Local inventory and telemetry state files are now protected with Windows DPAPI.
- Device health reports distinguish supported models, fresh battery percentages, battery steps, charging states and failures with unknown power state, and strip owner names from Bluetooth model names across languages.
- Anonymous screen groups report whether the taskbar indicator fit, was misplaced or could not be verified.
- Optional statistics include an anonymous active-usage heartbeat and weekly compatibility summaries; optional daily diagnostic summaries (under **Settings › Data**) report bounded read counters, taskbar placement outcomes and scrubbed crash sites. Individual support reports still require preview and confirmation.

## 1.0.3

### Devices
- Battery reading for more wireless headsets, mice and keyboards
- Each device is read on its own, so a device that stops responding no longer delays the others
- A new "charging" state without a level no longer brings back an old percentage

### Menu
- Redesigned tray menu with device icons and a Settings submenu
- **Settings** opens and closes with a click instead of on hover
- The menu windows have rounded corners on Windows 10 too, with a small gap between a menu and its submenu
- New languages: Chinese (Traditional) and Portuguese (Portugal), 22 in total

### Taskbar indicator
- No longer covers app buttons, the Windows 11 taskbar overflow button or the Windows 10 weather and news button
- When there is not enough room, devices are shown in two rows; with even less room they scroll from left to right, so every device stays visible
- After a resolution or scaling change it hides at once and comes back a few seconds later, instead of jumping back and forth

### Updates
- When a new version is available in the Microsoft Store, the menu shows only the update notice, with a link to the release notes: **Update** installs it in the app (if that is not possible, for example without an internet connection, the Store page opens), **Later** brings the usual menu back until the next start

### Privacy and statistics
- Optional anonymous usage and device compatibility statistics: a box in the first-run dialog, ticked by default, can be turned off in **Settings**, with a random ID that is replaced when statistics are turned off and on again. Local diagnostic files are never sent

### Look and license
- New app icon on the taskbar, in the tray, in the Start menu and on the Store tiles
- License terms are shown at first start; versions after 1.0.2 are not open source

### Fixes
- Windows now restarts the app after a crash or a hang (the earlier setting turned this off by mistake)
- Lines left inside the menu after changing the language
- A cut-off text in the update notice
- Other bug fixes

## 1.0.2

- Logitech wireless mice, keyboards and headsets (Unifying, Lightspeed and Bolt receivers, cable and Bluetooth)
- Sony DualShock 4 over USB and Bluetooth
- Any device that reports its battery through the standard HID battery usages
- **Low battery alert** in the tray menu: off, or 5% to 30% (15% by default)
- Opening the app while it is running now shows where it is instead of doing nothing
- Recognises 465 peripheral brands in the local diagnostic record
- The local record notes which device models work and which fail, to improve support
- Automatic sending of diagnostic data is part of the diagnostics setting and switched off in this version: nothing is sent

## 1.0.1

- New tray menu item **Save diagnostics on this PC**: turning it off deletes the saved hardware profile and crash reports and stops writing them
- New tray menu item **Report a problem**: opens the GitHub issue page in your browser
- The local hardware profile now also notes connected devices the app cannot read yet (brand, model, USB IDs, type), to decide which devices to support next
- Saved device entries not seen for 180 days are removed automatically
- New app icon
- Privacy policy added (PRIVACY.md)

## 1.0.0

First release.

- Battery level and charging state next to the system tray, on every monitor
- Razer wireless mice and keyboards, Sony DualSense (USB and Bluetooth), any Bluetooth device that reports its battery to Windows, and XInput controllers
- Device details on hover: name, level, time of the last reading and data source
- Low-battery and charge-complete notifications
- 20 interface languages, English by default
- Light and dark taskbar support
- Signed automatic updates with automatic rollback
- Local hardware profile and crash reports to help improve device support
- `--dump`, `--exit` and `--uninstall` command-line options
