# Changelog

## 1.1.5 (2026-12-27)

### Menu
- The Settings menu has its own icons, drawn in one style and in the color of the menu text. The notification sound has a melody icon.
- Many texts of the Settings menu are shorter.
- In Arabic the menus and the **Request support for a device** window read from right to left: the icons and check marks are on the right, and submenus open to the left.
- The header folds smoothly from the full app name to `WBBS` while a submenu is open, and back.
- Fixed: a very short tap outside the menu did not always close it.
- A mouse button that clicks twice by accident no longer closes the menu right after it opened, or opens it again right after it closed.
- Fixed: a click on the tray icon while the menu is open closes the menu instead of opening it again.

### Charging
- A single missed answer no longer clears the charging mark and the level of a device on the cable.
- The charge complete alert comes once per charge. It comes again only after the battery was used.
- Fixed: a device that is already full when it is connected no longer causes a charge complete alert.
- Flydigi controllers that report a finished charge now cause the charge complete alert.

### Taskbar
- The indicator follows the system tray at once and without flicker when an icon, a badge or the Do Not Disturb bell appears or disappears.
- Fixed: the indicator could stand in the wrong place after a full-screen app was closed.
- The place of the indicator is correct on more combinations of resolution, display scale and several monitors. Without enough room it hides instead of covering the tray, and returns as soon as there is room again.

### Support requests
- The **Request support for a device** window has a new design. Devices stand in four groups: active with a battery, offline with a battery, battery not confirmed, and without a battery.
- A device that is known through more than one connection (receiver, cable or Bluetooth) is listed once.
- The device list scrolls smoothly with the wheel, like a web page.
- The problems are chosen in a compact grid of two columns and four rows. The field for the expected level appears only when the battery percentage is wrong. The field for the product model is always there for a USB device, and for a Bluetooth device only when it is needed.
- Back in the report view returns to the confirmation. **No** there returns to the problem selection.
- Fixed: the message at the top of the window that says what happened to a request was cut off in most languages. It is now shown in full.
- Fixed: a second request was dropped without a word while the first one was still being prepared or sent. The app now says so.
- A request that the service refuses is explained in words instead of a code, also when a saved request is refused later.
- Fixed: a corrected product name of a Bluetooth device replaced the detected name while the window was open.
- On small screens the window is wider where needed, so that two-line problem texts are not cut off.

### Devices
- JBL Quantum headsets with the IDs `0ECB:206B` and `0ECB:2115` are now asked for their level. Earlier versions did not recognize their battery interface. No level has been confirmed on these models yet.
- The IO Aurora Pro 8K mouse receiver (`3554:FB40`) shares its ID with a keyboard receiver. The app now tells them apart and reads the mouse as a mouse. This has not been confirmed on the device yet.
- HyperX Cloud III: a level that the headset has not confirmed for 15 minutes is no longer shown.
- Fixed: a wireless keyboard that fell asleep could stay missing after a key press until the app was restarted or the receiver was moved to another USB port.
- Fixed: a device that was unplugged and connected again quickly could stay missing for up to 10 minutes.
- Fixed: 2.4 GHz mouse receivers with the vendor ID `1EA7` could show 0% while the mouse had not reported a level yet.
- The keyboard ID `258A:0150` is no longer read, because no device with this ID ever answered.

### Store updates and diagnostics
- The Store version handles update checks and finished update operations more carefully, as a precaution against rare crashes in the Windows update service. A crash report names the update step that was running.
- After an update the new version waits up to 3 minutes for the old one to close (before: 15 seconds), and the local log says so when it takes long.
- Diagnostics say more about Razer devices that send an unexpected answer and Bluetooth Xbox controllers without a level. They contain no serial numbers or device names from these answers.

## 1.1.4 (2026-12-25)

### Notification sounds
- Choose the sound of the app's notifications: four own sounds, or none.
- Add up to four sounds of your own (`.mp3`, `.wav` or `.m4a`, at most 10 seconds and 5 MB). The app keeps its own copy, so the original file can be moved or deleted.
- A volume slider applies to every sound and plays a sample when it is released.
- In a full-screen game a low battery can play the sound only. The notification itself comes after the game. This can be turned off.
- The app stays silent when notifications or their sounds are turned off in Windows, and during presentations.

### Devices
- Xbox controllers connected over Bluetooth show their level in percent, whenever Windows reports it.
- New: many MCHOSE mice and headsets, AJAZZ and EWEADN mice on their shared 2.4 GHz receiver, Razer BlackShark V2 HyperSpeed and BlackShark V2 Pro (2023), Barracuda X, HyperX Cloud MIX 2, XIBERIA K06S and K03S 7.1, Redragon M690 PRO and M602-KS, DELUX, Inphic and EWEADN S9 mice, Alienware 610M, AULA Kunlun L5 and SC580, AJAZZ AJ179 V2 MAX, MCHOSE G75 V2 and K99 V3 keyboards, MCHOSE G87 V3 and G98 V3 and Icefall PRO G375 keyboards, AJAZZ NearLink, MSI VERSA 300 ELITE, CROCIRIS X7, Waizowl OGM 8K, Darmoshark 8K and VGN Dragonfly 3 Turbo mice, Logitech G321 and G325 LIGHTSPEED headsets, Sony INZONE Buds, JBL Quantum headsets, and more receivers of Rapoo, WLMouse, LAMZU and CompX-based mice and keyboards. The BlackShark V2 Pro (2023) and the Barracuda X send their level by themselves, so the first level can take a while. Most of these readers have not been confirmed on every model yet. If a level is missing or wrong, use **Settings › Request support for a device**.
- New: Flydigi Apex 5, Apex 6 and Vader 5 Pro, GameSir Super Nova and BIGBIG WON controllers show the level that the controller itself reports, in one row with its own name instead of "Xbox Gamepad". Flydigi controllers report steps of 20 or 10 percent, and no number while they charge.
- Fixed: Rapoo mice and keyboards that push their level were never shown.
- Fixed: a switched-off HyperX Cloud III S, SteelSeries Arctis Nova 5 or a ROG receiver without its mouse is treated as switched off instead of as an error.
- Fixed: a mouse or keyboard that was silent for some minutes comes back sooner after it is used again.
- Two receivers of the same model are shown as two devices, each with its own name, icon and alert level.
- Battery levels of several Logitech, HyperX, ZOWIE and Finalmouse devices use a new battery curve. These levels are estimates and can differ by some points from earlier versions and from the maker's software.
- Wireless devices are asked less often while their level is known, and sooner while they charge or run low. Mice and keyboards are left asleep while nobody uses the PC.
- A device whose driver no longer answers does not keep an old level on screen: the level is marked as old and then disappears.
- A device in firmware update mode is never asked for its battery.
- The ASUS AURA lighting controller of a motherboard has no battery and is no longer listed under **Settings › Request support for a device**.
- Mice on a receiver that several brands share use the name that the device itself reports, instead of a fixed Redragon or LAMZU name.
- A controller with a reader of its own takes over the name, icon and alert level that were set for its "Xbox Gamepad" row, and another controller's row is never hidden by mistake.
- An invalid battery answer of a Jabra, Arctis Nova or Corsair headset is ignored instead of being shown as 100%.
- Fixed: many Bluetooth keyboards, for example AULA F87 Pro, AULA F99 and MCHOSE G87, were shown as a mouse.
- Fixed: "Apple" or "Samsung" stood before the name of keyboards from other makers that use an ID of these brands.
- A mouse whose receiver only calls itself "2.4G" is shown with a clearer name.
- Device names in Chinese, Japanese, Korean and Thai are no longer emptied in support requests and optional records.

### Taskbar and menu
- New device icons, drawn on whole pixels so that they stay clear on small taskbars, and a sharper app icon.
- New marks next to the level: a bolt that fills while the device charges, a green bolt with a few falling dots at 100% on the cable, and a quiet "zZz" while it sleeps. The animation stops in full-screen apps, on the lock screen and when Windows animations are turned off.
- One device is shown in one row, two or more always in two rows, on Windows 10 and Windows 11.
- Without enough room the devices scroll by in an endless loop, moved in step with the screen. The ends fade out softly, the loop slows to a stop under the pointer, and a new battery level no longer makes it jump.
- The indicator works on taskbars at the left and right edge of the screen, and stays next to the tray on right-to-left taskbars.
- The indicator checks its place, returns when something moved it, and no longer covers app buttons for a moment after the taskbar changes.
- The indicator also appears when Windows does not tell the app where the app buttons end.
- The indicator closes the gap soon after News and interests is turned off in Windows 10, and makes room for Widgets beside the tray in Windows 11.
- The tray icon returns after Windows Explorer restarts.
- The menu opens, closes and scrolls more smoothly.
- A right click on the taskbar indicator opens the menu. Starting the app a second time opens it as well, instead of a message that the app is already running.
- Device icons keep their place on the taskbar while a battery level changes.
- Numbers and percent signs follow the language of the app, for example %85 in Turkish.
- There are now 10 icons to choose from. The tablet icon is gone; a device that used it goes back to Auto.

### Notifications and updates
- A low battery and a completed charge are shown on a card of the app, with the picture, name and level of the device. The card appears even when notifications are turned off in Windows, waits while nobody uses the PC, and does not cover full-screen apps.
- All alert settings are now in one menu, **Settings › Alerts**: low battery with its levels and sounds, and charge complete.
- **Settings › Alerts › Charge complete alert** turns the notification about a full charge on or off. It is on by default.
- An available update and the rating question open their card directly, without a Windows notification first, so they also appear when notifications are turned off in Windows. The card does not take the focus from the window in use.
- Low battery, charge complete, update and rating cards wait while Do Not Disturb is on. "Charge complete" also waits until a full-screen app is closed.
- Update and rating cards stay open until you close them or choose a button. A click elsewhere no longer closes them; during a full-screen app they step aside and come back.
- An update started in the app is downloaded first and installed after a full-screen app ends.
- The app asks for a rating after about 10 days at the earliest and only after 5 days of use, when every connected device shows its level, and never within a week of a crash.

### Privacy and optional statistics
- The consent window is shown once more because the terms changed. Sharing stays off until it is chosen again in this window or under Settings › Data.
- The privacy policy and the license terms are shorter and easier to read. They describe the service providers by category: third-party cloud database, hosting and diagnostic infrastructure providers.
- The app no longer uses web analytics. If one service provider cannot take a record, it goes to another one, under the same choices and with the same content. The active-use count has no such backup.
- The policy and the terms say that the app does not currently display ads, and what would happen first if a later version did.
- The active-use count has a random ID of its own that cannot be matched with other records. Turning statistics off also has it deleted on the server.
- Turning sharing off stops requests that are already waiting or running.
- A daily diagnostic summary also says where in the app an error was caught, which tasks failed, which readers stopped answering, and how often a record had to go to the backup store. It holds no messages, names, serial numbers or paths of your PC.
- Support reports of Razer devices leave out the part of an answer that can hold a serial number.
- A confirmed support request that cannot be delivered is kept encrypted on the PC for up to 14 days and sent when a connection exists.
- The terms and the privacy policy state it plainly: the data is never sold and never used for profiling, personalized advertising or ad tracking.

### Stability
- Removed a likely cause of a rare crash inside Windows components. Optional diagnostic summaries now also name the part of the app in which a crash happened.
- The app does less work in the background, above all during full-screen games and while the PC is locked.
- Settings are saved more safely, and a damaged settings file is completed from its backup.
- Uninstalling removes only the files of the app.

## 1.1.3 (2026-12-20)

### Low battery alerts
- The low battery level can be set for all devices or for each one. The menu has a switch between General and Per-device; a click on a device opens its levels right below it.
- A second alert comes when the battery is critical: at 5% or at an empty step.
- Devices that report only a few levels, such as some controllers and headsets, now alert at their own low step, even when it lies above the chosen level.
- An alert is no longer lost when Windows cannot show it or a full-screen app is in front: it comes later.
- The levels to choose from are now Off, 5%, 10%, 15% and Custom. A level of 20, 25 or 30% that was set before is kept and shown as the custom one.
- Changing the level no longer sends alerts while the menu is open. They come once, after it is closed, for the levels that were chosen.

### Devices
- Razer: a device that gave a battery level once stays in the list after a failed reply, and wireless keyboards are shown as keyboards, not as mice.
- Corsair: all devices on one Slipstream receiver are shown, also two mice, each counted once and with its own type.
- ASUS: a sleeping mouse or keyboard stays in the list with its last level.
- A device is shown as asleep only when it or its receiver says so. After a missed read, the last level stays as it was.
- Keyboards and mice with SONiX, Rongyuan or CompX chips, and the MCHOSE V9 PRO headset, are recognized more reliably. Other products that only share their USB IDs are listed as not supported instead of as not answering.
- A problem while looking for new devices no longer discards battery levels that were already read.

### Device icons
- Click a device's icon in the menu to choose one of 11 icons, or Auto for the automatic one. The choice applies to the menu, the taskbar and the support request list.
- All 11 device icons are newly drawn in one style and stay sharp and centred at every display scale, such as 125% or 150%.
- Better automatic icons for earbuds, Bluetooth speakers, remotes, game controllers, and several mice and headsets.

### Privacy and optional statistics
- The consent window is shown once more because the terms changed. The optional sharing box starts unchecked, also for users who shared before: sharing stays off until it is chosen again in this window or under Settings › Data.
- Where a network or country blocks the main service, support requests and the optional records go to a regional fallback store. It is not used while the main service answers or the PC is offline.
- The fallback store has no accounts. Statistics, support requests and diagnostic summaries stay separate there, each with a random key of its own that is kept encrypted on the PC. Turning statistics or diagnostic summaries off deletes the key of that area.
- The privacy policy describes the additional service provider, explains how long records are kept and how requests about data are handled, and states how the app communicates with devices. The app never changes persistent device settings.
- With optional statistics on, a device icon you choose is reported only as a fixed category, never as text.

### Updates and ratings
- The app looks for a Microsoft Store update once or twice a day while it runs and after the PC wakes up, not only when it starts, and shows one notification each time it runs until the update is installed.
- An update has its own small card near the tray, opened by a click on its notification, instead of a part of the menu. It shows the progress, says when an install failed and leads to the Store.
- After "Later", the next start of the app stays silent and the one after it offers the update again.
- A slow download is no longer reported as failed after 10 minutes while it still makes progress.
- From time to time a notification asks for a rating, with a small card for Now, Later and "Don't ask again". The first one comes after about 10 days, the next ones 30 days apart, and none after three without an answer. It never comes before a battery level was read or within a week of a crash.
- Update and rating notifications wait while the PC is locked, in quiet time and while a full-screen app is in front.

### Menu and windows
- A click in the menu always applies to the device it was made on, also when other devices connect or disconnect while the menu is open.
- The consent window always fits the screen, with both boxes and buttons visible, and is laid out correctly at every display scale and after moving to another monitor. Its text is shorter and scrolls only when there is no room for all of it.
- The consent window is easier to read: its checkboxes no longer look disabled, its text is visible in Windows contrast themes, and focus frames appear only when the keyboard is used.
- The tray tooltip shortens long names so that every battery level fits.
- Hints on the taskbar point at the app's own tray icon, or at the ^ button when the icon is hidden behind it.
- The menu shows the app version in its header.
- The tooltip of a charging device without a known level shows "--" instead of "-1%".

### Stability
- Battery levels on the taskbar and in the menu are updated first, so a problem in the optional statistics cannot hold them back.
- Update checks and installs through the Microsoft Store are more reliable and never overlap.
- Support requests hold more useful details for devices that rarely answer.
- Optional daily diagnostic summaries say at which step the battery reading had stopped when it had to be restarted.

## 1.1.2

### Devices
- Battery levels for many more 2.4 GHz wireless keyboards, and for more mice, of brands that share the same receivers. Charging is shown only when the keyboard reports it in a way the app can verify.
- New headsets: Logitech PRO X 2 and G522, Logitech G435 and MCHOSE V9 PRO. One version of the G435 receiver is not read, because asking it for the battery level interrupts the sound.
- Logitech receivers: paired devices are found more reliably, a sleeping device keeps its last level, and one slow receiver no longer delays the others. G733 levels now match G HUB more closely.
- A second device paired to a Logitech receiver but switched off for over an hour is hidden, and returns within minutes of being switched on.
- Some QMK/VIA keyboards (such as the ATK RS7 Air and Pulsar PCMK 2 HE TKL) are no longer mistaken for wireless mice.
- A Logitech G522 or PRO X 2 headset that is switched off is asked again every 2 minutes instead of all the time.
- A list of supported devices ([SUPPORTED_DEVICES.md](SUPPORTED_DEVICES.md)), linked from the README.

### Taskbar, menu and windows
- The menu stays on screen with an auto-hidden taskbar and when opened from the hidden icons of the taskbar. With many devices it scrolls instead of growing past the bottom of the screen.
- The support request and consent windows open on the monitor under the cursor and adapt when moved to a monitor with a different scale.
- The "update completed" card no longer opens over a full-screen game or presentation; it waits until the menu is used.
- On a secondary taskbar, the indicator leaves room for the clock's seconds when Windows shows them.
- Arabic menu texts keep colons, percent signs and numbers in the right place.
- "Report a problem" closes the menu before the browser opens.
- Dark title bars also work on Windows 10 1809 to 1909.

### Stability and updates
- Waking from Modern Standby no longer restarts the battery reading; devices are looked up again right away, as after a normal resume.
- The battery reading keeps recovering from a stall in an app that runs for days.
- Secure connections also work on Windows versions that reject TLS 1.3.
- The Microsoft Store update dialog keeps working for up to 10 minutes while an update installs.

### Privacy and optional statistics
- Owner and room names are removed from Bluetooth device names in more forms, such as "AirPods (Name)", "AirPods Pro Name - Find My" and names in Chinese, Japanese and Korean. A name that cannot be told apart from a personal name is not sent.
- The privacy policy describes the reasons a daily diagnostic summary can give when the taskbar was not measured, and the summary gives the real one (no devices, indicator off).
- A daily summary that could not be delivered is sent again later, and an expired sign-in no longer stops delivery for the day.

### Support requests
- Devices without a readable battery are listed under "Battery not confirmed", with a softer warning.

## 1.1.1

### Devices
- Battery levels are found for more Bluetooth devices, including devices that Windows lists twice, where an old entry used to hide the current level.
- Fixes for ASUS, Corsair, HyperX, Logitech and SteelSeries devices, and support for the SteelSeries Arctis Nova 5X.
- More wireless mice, keyboards, controllers and headsets that report their battery in a standard way are read, never the battery of a UPS or laptop.
- Bluetooth devices whose name says nothing about them (for example a mouse named "BT5.0") now get the right device type.

### Stability and updates
- Microsoft Store updates are installed silently when possible; otherwise the Store dialog opens centred instead of shrunk in the top-left corner. An "Updating" card is shown.
- The app is more robust against crashes, and reports and updates are handled more safely.
- "Start with Windows" works in more cases.

### Support requests
- Support requests include what the app showed and, for wrong levels, the level you expected.
- The device list leaves out phones and virtual devices, which have no battery the app could read.
- "Device is not listed" is no longer offered for a device the app already shows a level or charging state for.

### Privacy and optional statistics
- Device health reports give a reason for every unknown value and record only what changed.
- Sending diagnostic data stops for the day when the server refuses it, and waits up to an hour when the server is busy or the PC is offline, instead of retrying every minute.

## 1.1.0

### Devices
- New wireless mice: ATK / VXE, Kysona, Pulsar, Hator Pulsar 3 Wireless, Redragon, Attack Shark, Glorious, LAMZU, G-Wolves, Hitscan, WLMouse, VAXEE, Endgame Gear, ZOWIE and Finalmouse.
- New wireless headsets: ASTRO A50 / A20, Turtle Beach Stealth 700 Gen 3, Audeze Maxwell and Poly headsets on the BT600 adapter.
- Razer wireless devices are found while Razer Synapse 4 runs, including **Razer Basilisk V4 Pro**, **Razer Mouse Dock V2 Pro** and **Razer BlackShark V3 Pro**.
- More HyperX, Razer, Corsair, SteelSeries, ASUS, Logitech (including PRO X3 SUPERSTRIKE wired) and Jabra models.

### Name and menu
- Renamed the app to **Wireless & Bluetooth Battery Status** (existing settings and Microsoft Store updates carry over automatically).
- All submenus now open and close with a click instead of on hover.
- Privacy and diagnostics options are grouped under **Settings › Data**.
- Long menu items scroll smoothly from left to right, and the Language submenu shows all 22 languages in full.

### Taskbar indicator
- Choose which displays show the indicator (**Settings › Displays**).
- Levels appear sooner: a slow device no longer holds back the others.
- Device and charging icons stay steady when a device misses one reading.
- The tooltip shows the running time and uses the app's light or dark colours.
- Better placement on vertical taskbars and with right-to-left languages, and the first-run hint on Windows 10 works when the tray icon is hidden behind the `^` button.

### Privacy, security and optional statistics
- Optional statistics are off by default for new installations. When turned on, they include weekly compatibility summaries, device health reports and an anonymous count of active installations.
- Optional daily diagnostic summaries (under **Settings › Data**) report read counts, taskbar placement and crash locations without personal data.
- Owner names are removed from Bluetooth model names in many languages.
- The local device list and statistics files are encrypted for your Windows user account.

### Support requests
- Request support for a device from the menu. Nothing is sent before you confirm, and the full report can be read first.

## 1.0.3

### Devices
- Battery reading for more wireless headsets, mice and keyboards
- Each device is read on its own, so a device that stops responding no longer delays the others
- A new "charging" state without a level no longer brings back an old percentage

### Taskbar indicator
- No longer covers app buttons, the Windows 11 taskbar overflow button or the Windows 10 weather and news button
- When there is not enough room, devices are shown in two rows; with even less room they scroll from left to right, so every device stays visible
- After a resolution or scaling change it hides at once and comes back a few seconds later, instead of jumping back and forth

### Menu
- Redesigned tray menu with device icons and a Settings submenu, which opens and closes with a click instead of on hover
- New languages: Chinese (Traditional) and Portuguese (Portugal), 22 in total
- The menu windows have rounded corners on Windows 10 too, with a small gap between a menu and its submenu

### Updates
- When a new version is available in the Microsoft Store, the menu shows only the update notice, with a link to the release notes: **Update** installs it in the app (if that is not possible, for example without an internet connection, the Store page opens), **Later** brings the usual menu back until the next start

### Privacy and statistics
- Optional anonymous usage and device compatibility statistics: a box in the first-run dialog, ticked by default in this version, can be turned off in **Settings**, with a random ID that is replaced when statistics are turned off and on again. Local diagnostic files are never sent

### Look and license
- License terms are shown at first start
- New app icon on the taskbar, in the tray, in the Start menu and on the Store tiles

### Fixes
- Windows now restarts the app after a crash or a hang (the earlier setting turned this off by mistake)
- A cut-off text in the update notice
- Lines left inside the menu after changing the language
- Other bug fixes

## 1.0.2

- Logitech wireless mice, keyboards and headsets (Unifying, Lightspeed and Bolt receivers, cable and Bluetooth)
- Sony DualShock 4 over USB and Bluetooth
- Any device that reports its battery through the standard HID battery usages
- **Low battery alert** in the tray menu: off, or 5% to 30% (15% by default)
- Opening the app while it is running now shows where it is instead of doing nothing
- Automatic sending of diagnostic data is part of the diagnostics setting and switched off in this version: nothing is sent
- The local record notes which device models work and which fail, to improve support
- Recognises 465 peripheral brands in the local diagnostic record

## 1.0.1

- New tray menu item **Save diagnostics on this PC**: turning it off deletes the saved hardware profile and crash reports and stops writing them
- Privacy policy added (PRIVACY.md)
- New tray menu item **Report a problem**: opens the GitHub issue page in your browser
- The local hardware profile now also notes connected devices the app cannot read yet (brand, model, USB IDs, type), to decide which devices to support next
- Saved device entries not seen for 180 days are removed automatically
- New app icon

## 1.0.0

First release.

- Battery level and charging state next to the system tray, on every monitor
- Razer wireless mice and keyboards, Sony DualSense (USB and Bluetooth), any Bluetooth device that reports its battery to Windows, and XInput controllers
- Low-battery and charge-complete notifications
- Device details on hover: name, level, time of the last reading and data source
- Light and dark taskbar support
- 20 interface languages, English by default
- Signed automatic updates with automatic rollback
- Local hardware profile and crash reports to help improve device support
- `--dump`, `--exit` and `--uninstall` command-line options
