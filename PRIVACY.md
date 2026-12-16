# Privacy Policy

**Wireless & Bluetooth Battery Status**, published by oz3R
Applies to releases from version 1.0.3 onward (updated for version 1.1.2).

## Summary

- Wireless & Bluetooth Battery Status does not collect, sell or share your name, email address, account details or personal files.
- It keeps a small amount of technical data on your PC, to diagnose problems and to add support for more devices. These local files are never uploaded automatically. Sensitive local state files are protected with the Windows Data Protection API (DPAPI) for your Windows user account.
- **Optional technical statistics & daily diagnostic summaries are OFF by default.** On first start, the optional sharing box is **unchecked by default**; on updates, your existing choice is preserved and never turned on automatically. Sharing is completely optional and does not affect battery monitoring features, though enabling it is the best way to help improve device compatibility and app reliability. When you opt in, the app shares: (1) device health records (device model, read outcome and level trend, never the battery percentage), short technical descriptions of device interfaces, weekly compatibility/taskbar summaries (`wbbs-db`), and a periodic active-usage ping (`app_online` to Google Analytics, version and channel only); and (2) up to one daily numeric diagnostic summary (`wbbs-log`: read counters, display/taskbar placement and scrubbed crash sites). Both can be turned on or off independently at any time in **Settings › Data**.
- **Support requests are a separate choice.** Choose a device in the menu, pick the problems, press **Send** and confirm with **Yes, send**. **Show report** opens the full report before you confirm (section 5, "Device diagnostic report"). It works with optional sharing turned off.
- The app has no user account, no sign-in, no advertising and no tracking across apps or websites. To send optional reports to Firebase and Google Analytics, it uses a **random pseudonymous installation identifier** (a random technical ID with no name, email or password; section 5).
- You can turn local diagnostic storage off at any time in **Settings › Data**; the saved local files are then deleted at once.

## 1. Data stored on your PC

The app keeps these files in its own private app storage (`%LOCALAPPDATA%\Wireless & Bluetooth Battery Status\` inside the Microsoft Store package's virtualized local cache, automatically migrated from the earlier `Wireless Battery Status` folder on upgrade), which Windows removes when you uninstall the app. Starting with version 1.1.0, `inventory.json`, `weekly-statistics.json`, `device-health.json`, `support-account.json` and `diagnostics-delivery.json` are encrypted on disk with the Windows Data Protection API (DPAPI) for the current Windows user.

| File | Contents | Purpose |
|---|---|---|
| `settings.ini`, `settings.ini.bak` (a copy, used if the first file is damaged) | Your settings: language, theme, low battery level, hidden devices, names you give your devices, taskbar indicator, startup, diagnostics and statistics on or off, and the version of the license terms you accepted | To remember your choices |
| `inventory.json` | Hardware and software profile (see section 2) | To diagnose problems and add device support |
| `crashes\crash-*.json` | What went wrong and where in the app, app version, running time and a short summary of Windows, displays and language. Up to 20 reports | To fix crashes |
| `error.log` | Short notes about recoverable problems while local diagnostics are enabled. Up to 256 KB | To fix problems |
| `weekly-statistics.json` | Weekly counts, pending reports and the anonymous Firebase account used to send them | To deliver one report per completed week |
| `device-health.json` | Device observations, read outcomes and pending health updates while sharing is enabled | To distinguish changes over time, retry delivery and avoid duplicate reports |
| `support-account.json` | Separate anonymous account and sign-in token saved after a confirmed support request | To count one vote per installation for each issue on a device model |
| `diagnostics-delivery.json` | Pending numeric diagnostic summary, last delivered UTC day and separate anonymous Firebase account credentials | To retry delivery and limit summaries to one per UTC day |

## 2. Diagnostic data on your PC

`inventory.json` contains:

- **Displays:** resolution, refresh rate and scaling. From version 1.1.0 the processor, graphics card, memory size, mainboard and PC model are no longer recorded.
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
- names of Bluetooth devices (you or Windows may have set them) or names you give your devices. Device health records and diagnostic reports may contain the model name a device reports for itself (section 5)
- serial numbers, hardware IDs (HWID) or other identifiers that point to one specific device or PC
- MAC or Bluetooth addresses
- battery percentages in device health records or automatic technical samples (they hold only the read outcome and whether the level is rising, falling or stable). A device diagnostic report that you send yourself may include the battery level the app showed (section 5)
- your location
- file and folder paths (paths in crash reports are masked)
- raw data exchanged with your devices (the one exception is a device diagnostic report that you request and send yourself; section 5 lists what it holds)
- the contents of your files, what you type, your browsing or anything else you do on your PC

## 4. Your choices

- **Turn local diagnostics off:** clear **Save diagnostics on this PC** under **Settings › Data**. The app removes the local inventory, crash reports and `error.log`, and stops writing these files (and stops daily diagnostic summaries). Turn it on again from the same menu.
- **Optional technical statistics & daily diagnostic summaries:** on first start, the optional sharing box is **unchecked by default**. On updates that show revised terms, your existing sharing preference is preserved and never silently enabled. Your choice does not affect battery monitoring features. Under **Settings › Data**, you can independently turn **Send anonymous statistics (optional)** and **Send diagnostic summaries (optional)** on or off at any time. Turning sharing off stops requests immediately and removes pending reports and local Firebase credentials (a new random installation ID is created if you opt in again later). Uninstalling stops all future reports.
- **Device diagnostic report:** nothing is sent unless you choose **Settings › Request support for a device**, pick a device and a problem, press **Send** and confirm with **Yes, send**. **No**, **Cancel**, Esc or closing the window sends nothing.
- **Delete everything on your PC:** uninstall the app in **Settings › Apps**. Windows removes all of its data. For versions 1.0.2 and earlier downloaded from GitHub, run `WirelessBatteryStatus.exe --uninstall`, or delete the folder `%LOCALAPPDATA%\Wireless Battery Status\`.

## 5. Anonymous statistics (optional)

**Purpose.** Weekly reports help the developer compare device compatibility between releases and identify display configurations where the taskbar indicator does not fit or cannot be verified. Device health records show which device models the app reads reliably, and technical samples give the details needed to add support for more devices.

**Device health.** With sharing enabled, the app sends a short health record for each battery device it detects. A record is sent when a device is first seen or its state changes, and otherwise at most once a week, so it can arrive before the first weekly report. It contains:

- the device model identifier: the public USB or Bluetooth vendor and product ID, or, when there is none, a hash of the name the device reports for itself; for a device the app does not know, also the model name the device reports for itself (for example "Soundcore K20i"), with personal parts such as an owner's possessive name removed across supported languages
- the device type, connection and transport (wired, dongle or Bluetooth), and which reader the app used
- the read outcome (readable, asleep, uncertain, failing or unreadable), the charging state, whether the level is rising, falling or stable, and an error category. The battery percentage is never included
- which battery fields the device's HID report descriptor declares
- the day the device was last seen (the day only, no time), how many days this week it was seen, readable and failing, the number of failures and the day of the last failure
- the app version, the app version the device was first seen with, and the build channel

The records are stored under a random **pseudonymous installation identifier** (an anonymous Firebase Auth UID with no name, email or password), so each model is counted once per installation without identifying you personally. Because this random ID distinguishes the same installation over time until sharing is turned off or the app is uninstalled, it is treated as pseudonymous technical data under data protection laws such as the GDPR and KVKK. Reconnecting does not count the installation again. Turning sharing off or reinstalling deletes the local ID. Counts describe participating installations, not individual people or physical units.

**Technical samples.** For each device model and app version, up to 5 installations send one technical sample: the device's HID interface codes and report sizes (up to 8 interfaces), the battery hint, the transport and the declared battery fields. Automatic samples contain no raw device replies, feature report contents or input reports; these appear only in a device diagnostic report that you confirm yourself (below).

**Report contents.** The app sends the app version, device types and model-level identifiers where available, connection and reader categories, counts of battery and charging outcomes, and limited HID interface codes and report sizes for support candidates or devices with problems. It also sends grouped counts by number of monitors, primary or secondary display, width and scaling range, orientation, taskbar edge and thickness range, visible device count and placement outcome. The app does not attach monitor identifiers, exact coordinates or screenshots. The weekly report contains no raw device replies, input reports or battery percentages.

The weekly report also counts crashes, reader failures and restarts, and support report delivery failures by fixed category. Windows settings, crash text, file paths and the contents of local log files are excluded.

**Active-usage heartbeat.** While optional statistics are enabled, the app sends a minimal `app_online` event to Google Analytics (Measurement Protocol) every 10 minutes while running and online. It contains only a hashed pseudonymous installation client ID (`client_id`), the app version and build channel (never device names, battery levels, hardware IDs or personal information). This lets the developer see approximate active installations per version. Turning statistics off stops these requests immediately.

**Delivery and retention.** The app aggregates on the PC and sends one report per completed UTC week to Cloud Firestore (`wbbs-db`) with an anonymous Firebase account. The account has no name, email or password. Failed sends are retried at most hourly while the app runs, for up to 14 days after the week ends. New reports and support reports are kept for the current and previous two calendar months. Device health records are removed when the device has not been seen for 180 days, and technical samples from app versions older than the five most recent releases are deleted. The developer removes older records from Firestore and the local analysis copy. Before removal, the developer may keep a local copy of expired records with the installation identifier removed, used only for compatibility statistics across releases; such a copy cannot be linked to an installation or a person. If you turn sharing off or uninstall the app, data already sent stays until these periods remove it; it cannot be linked to a person. Earlier releases may still send their own Firestore and Google Analytics records under their existing policy.

**Your access and choices.** The developer, oz3R, reads reports using authorized access for compatibility work. You can decline weekly sharing and still send a support request by confirming it with **Yes, send**. The app can check whether an example exists and whether this installation already voted. Detailed report contents require authorized developer access.

**Device diagnostic report (only when you ask for it):** you can report a problem with a USB or Bluetooth device Windows knows, including a device that is currently offline. It is separate from the statistics and works with them turned off.

- **How it works:** open the tray menu, then **Settings › Request support for a device**. Select a device and the problems you observe, press **Send** and confirm with **Yes, send**. **Show report** in the confirmation opens the full report first. For Bluetooth, the name the device reported for itself when it was paired is used as the model, never a name you or Windows gave it. If you pick **Wrong device name**, or the device reported no usable name, you enter the manufacturer's brand and model instead. The confirmed report counts one vote from this installation for each selected issue. The first report for a device model supplies an example, and later votes use that example. Each issue records its first and most recent vote time. A repeated submission from the same installation leaves that issue's count as it is. If the selected device is not connected, the support window shows a warning, and the report then contains no readings from the device. **No** returns to the problems without sending. **Cancel**, Esc or closing the window discards the request.
- **What it contains:**
  - App version, Windows build number, build channel and the day.
  - The device type, connection and observed connection state, and the problems you picked. A USB report uses public vendor and product IDs and a product name Windows knows. A Bluetooth report uses the name the device reported for itself, or the brand and model you entered instead, and a grouping key derived from that text. Reports for Bluetooth or offline devices contain no raw HID readings.
  - Its HID collections (up to 8): usage page, usage, report sizes and interface number.
  - The device's report layout from Windows: for up to 8 collections and up to 64 fields each, the kind of field, report ID, usage page, usage, size in bits, count and value range.
  - Up to 32 feature reports that the app read from the device with the standard Windows read request (`HidD_GetFeature`), the first 64 bytes of each. For each read that failed, the collection, report ID and the Windows error code.
  - For a connected USB device: up to 16 input reports (the first 64 bytes of each) that the device itself sends while the app listens for at most 3 seconds, only on its manufacturer-specific (vendor) HID collections. The app never listens to keyboard, mouse, consumer-control or touch collections, so no keys and no mouse movement are recorded. No input reports are collected for Bluetooth or offline devices.
  - For a USB device: the product and manufacturer names stored in the device (HID strings), the device release number, and the brand derived from the USB vendor ID.
  - For a Bluetooth device: whether Windows reports a battery level property for it.
  - Only if you picked a battery level or charging problem: what the app showed for the device (battery percentage, charging state, how old that reading was and the reader type), and the battery percentage you expected, if you typed one.
  - The app never writes anything to the device for this report.
  - The last up to 20 battery reads of this device that the app made while it was running: result, response time and the first 32 bytes of the device's answer.
  - The transport (wired, dongle or Bluetooth) and which battery fields the device's HID report descriptor declares.
  - The random ID of the anonymous Firebase account. Each vote also records the app version.
  - Only if anonymous statistics are on: a short one-way code derived from the anonymous statistics account (the first 16 hexadecimal characters of its SHA-256 hash). It lets the developer match the vote with this installation's device health records. The statistics account ID itself is not sent with the vote, and the code cannot be turned back into it.
- **What it does not contain:** the statistics ID (with statistics on, only the one-way code above), any serial number or MAC address that the app adds (it adds none; a device's own answers in the report are shown as they are), file or device paths, input reports from keyboard, mouse, consumer-control or touch collections, Bluetooth addresses, Bluetooth names you or Windows set, and names you gave your devices. The report is cut to at most 64 KB. The device's own answers are included as they are; open **Show report** to read them before you confirm, and press **No** or **Cancel** if it contains something you do not want to send.
- **Account:** support uses a separate anonymous Firebase account saved locally after the first send, regardless of the weekly statistics choice. This account lets the app avoid counting the same installation again.

Nothing from section 3 is ever sent, except as stated for the diagnostic report above, and neither are the files in section 2.

**Legal basis, international transfers and your rights (GDPR / KVKK).** Optional technical statistics, active-usage pings and daily diagnostic summaries are processed strictly on the basis of your **explicit opt-in consent** (GDPR Art. 6(1)(a) / Turkish KVKK Art. 5(1)). You may withdraw consent at any time in **Settings › Data** with immediate effect, without affecting any battery monitoring feature or the lawfulness of processing before withdrawal. Google LLC processes these records as the developer's service provider under the [Firebase Data Processing and Security Terms](https://firebase.google.com/terms/data-processing-terms) and applicable Standard Contractual Clauses (including EU SCCs and applicable KVKK Art. 9 cross-border transfer safeguards). Google receives your IP address when your app connects; the app does not include your IP address or location in any payload. Because records are stored only under a random pseudonymous installation ID with no name or email, the developer cannot look up a specific person's records; turning sharing off or uninstalling breaks the link to future data, and existing records are deleted after the fixed retention periods above (up to 180 days). For privacy questions or rights requests, see the Contact section below.

## 6. Network access

**Optional diagnostic summaries.** The separate **Settings › Data** option sends up to one summary per UTC day to the developer's `wbbs-log` Cloud Firestore project. The summary contains application version, numeric Windows build, up to 20 device USB vendor/product IDs and cumulative read success/failure and charging-seen counters, up to 20 unsupported USB IDs, up to eight screen dimensions and scale values, the latest taskbar placement outcome and edge (or, while it has not been measured, the reason from a fixed list of categories such as indicator off, no devices, full-screen app or hidden taskbar), the count of locally stored crash reports for the current app version, up to eight scrubbed crash sites (exception type and module offset or source location, with paths removed), and counts of fixed error categories in the last 100 local log lines. These are bounded observations and cumulative counters. They do not establish whether a silent device is faulty. Local files, raw log messages, device names, file paths and raw crash contents are excluded from this summary. Summary text is limited to 12,000 bytes. The application retries a pending report while running, retaining only today's summary. Turning sharing off stops new requests and removes its queue and anonymous account. An in-flight request may finish. Records are retained for 90 days and removed by the developer's maintenance process. This uses a separate anonymous technical account from statistics and support votes. Google processes these records through Firebase Authentication and Cloud Firestore. The developer reads them through authorized administrative access.

- **Anonymous statistics:** while sharing is enabled, the app connects over HTTPS to Cloud Firestore (`wbbs-db`) and Firebase Authentication for device health records and technical samples (when a device is first seen, when its state changes, and otherwise at most once a week), weekly reports and delivery retries, and to `www.google-analytics.com` every 10 minutes for the anonymous `app_online` active-usage count.
- **Device diagnostic report:** only when you confirm with **Yes, send** (section 5), once per report, the app connects to `identitytoolkit.googleapis.com` and `securetoken.googleapis.com` for the anonymous account and to `firestore.googleapis.com` to send the report. This also happens with the statistics turned off.
- **Updates:** when the app starts, it asks Windows' Microsoft Store service whether a newer version is available, and shows a notice in the menu if so. If you choose to update, the Store downloads and installs it; otherwise the app opens its Store page. The request is made and handled by the Microsoft Store under Microsoft's privacy statement; the app adds no data of its own.
- **Otherwise the app does not connect to the internet.**
- **Versions 1.0.2 and earlier from GitHub:** these connected only to GitHub (`api.github.com`, `github.com` and GitHub's download servers) to check for new versions. Those requests contained no personal data. GitHub can see your IP address, as with any website; see the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- **Report a problem:** this menu item opens the project's GitHub issue page in your web browser. The app itself sends nothing. Anything you write there is public and is handled by GitHub.

## 7. Devices

The app reads the battery level and charging state of your wireless devices. It sends only read-only requests to devices it supports, never changes their settings, and never sends commands to unknown devices. The one addition is the device diagnostic report that you request (section 5): for that device only, the app reads its report layout and feature reports with Windows' standard read request, and never writes to it.

## 8. Children

The app collects no personal data from anyone, including children.

## 9. Changes to this policy

When this policy changes, the new version is published at https://github.com/EnesOZR/WBBS-App/blob/main/PRIVACY.md. The app shows changed terms before you continue to use it.

## 10. Contact

- Questions about this policy: [open an issue](https://github.com/EnesOZR/WBBS-App/issues). The statistics contain nothing that identifies you, so they cannot be looked up by person; to end any link to data sent before, uninstall the app (section 4).
- Security problems: report them privately as described in [SECURITY.md](https://github.com/EnesOZR/WBBS-App/blob/main/SECURITY.md).
