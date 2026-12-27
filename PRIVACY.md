# Privacy Policy

**Wireless & Bluetooth Battery Status** ("the app"), published by Enes Özer (publishing as oz3R), who is responsible for the data described here (the controller)
Applies to releases from version 1.0.3 onward (updated for version 1.1.5, terms version 11).

## Summary

- **The app does not identify you.** It does not collect or send your name, email address, account details, serial numbers, file paths or personal files, and it has no user account or sign-in.
- **Optional sharing is OFF by default.** The sharing box is unchecked on first start. Version 1.1.4 asks everyone again: sharing stays off until you opt in, even if you shared before. Battery monitoring works the same either way.
- **What you can share is technical data under random IDs:**

| Kind of data | Why | When |
|---|---|---|
| **1. Device and hardware technical data:** device models, whether the battery could be read, short technical descriptions of device interfaces, display and taskbar layout in ranges | To improve the app and its compatibility with devices | Only if you opt in |
| **2. Random installation IDs and usage statistics:** a sign that an installation is in use, with app version, app language, distribution channel and Windows generation | To count active installations and see how healthy the app is | Only if you opt in |
| **3. Crash and diagnostic summaries:** at most one numeric summary a day, with scrubbed crash sites | To fix bugs and improve stability | Only if you opt in |
| **4. Device support requests:** a technical report about one device | To add or repair support for that device | Only when you send one yourself |

- **What this data is never used for.** It is **never sold**, **never used to build a profile of you** and **never used for personalized advertising or ad tracking**.
- **Who processes it:** reputable third-party cloud database, hosting and diagnostic infrastructure providers that work for the developer (section 6).
- **Support requests are a separate choice.** Device support requests are separate from optional sharing. You can send one whether sharing is on or off, and declining or turning off sharing never blocks it. Sending one does not turn sharing on. Nothing is sent until you can view the full report and confirm that single request with **Yes, send**. A confirmed request that cannot be delivered is kept on your PC and retried for up to 14 days.
- You can change every choice at any time in **Settings › Data**.

## 1. Data stored on your PC

The app keeps its files in its own private app storage (`%LOCALAPPDATA%\Wireless & Bluetooth Battery Status\`, inside the storage that Windows sets aside for the Microsoft Store package). Windows removes them when you uninstall the app. These files are never uploaded automatically. From version 1.1.0, files that hold device lists, pending reports, IDs or keys are encrypted with the Windows Data Protection API (DPAPI) for your Windows user account.

| File | Contents |
|---|---|
| `settings.ini`, `settings.ini.bak` | Your settings, the names and icons you choose for devices (with the USB vendor and product ID of a USB device), the names of sounds you added, the version of the terms you accepted, and when the app may next offer an update or ask for a rating |
| `receivers.json` (from version 1.1.4) | Only after two receivers of one model were plugged in together: their USB vendor and product IDs and a one-way code for each, so that both keep their own name and settings. Never sent |
| `sounds\custom-1.wav` to `custom-4.wav` (from version 1.1.4) | Converted copies of up to 4 notification sounds that you added. The original file is only read. Never sent |
| `inventory.json` | Hardware and software profile (section 2) |
| `crashes\crash-*.json` | Up to 20 crash reports: what went wrong and where in the app, app version, running time, a short summary of Windows, displays and language, and the last 20 lines of `error.log`. User names, user folders and email addresses are masked, and from version 1.1.4 device names are removed. With diagnostics off there is no report: from version 1.1.4 the Store version then writes one empty file, `crashes\last`, and deletes it at the next start |
| `error.log` | Short notes about recoverable problems and about devices that appear or disappear, up to 256 KB. From version 1.1.4 a device is noted by its type and USB ID, before that by the name the app shows |
| `weekly-statistics.json`, `device-health.json`, `weekly-crash.mark` | Only with sharing on: pending weekly reports, device observations and the time up to which crashes were counted |
| `diagnostics-delivery.json` | Only with diagnostic summaries on: the pending summary and the day of the last one |
| `support-queue.json`, `support-account.json` | Up to 10 confirmed support requests that still wait for delivery, for up to 14 days. The second file exists only up to version 1.1.3; version 1.1.4 deletes it once the records are linked (section 5, "Counting once") |
| Random keys and pseudonymous sign-in files (`*-key-*.json`, `*-account-*.json`) | Written only when something was sent: random IDs, a separate one for each purpose, without a name, email address or password. The file for support requests also lists up to 100 device models whose example was sent. Turning an option off deletes its files at once; those for support requests are removed with the app |
| `route-state.json` | When a server may be asked again. Holds nothing about you |

## 2. Diagnostic data on your PC

`inventory.json` contains:

- **Displays and Windows:** resolution, refresh rate and scaling; Windows edition, version and build; display language, region format and keyboard layouts. From version 1.1.0 the processor, graphics card, memory size, mainboard and PC model are no longer recorded.
- **App:** version, distribution channel, language, first start time and number of starts.
- **Devices:** name, type, brand, USB vendor and product ID of recognised devices, how they were read, how often this worked, and when they were first and last seen; for connected devices the app cannot read yet also their report layout; names and USB IDs of other connected input devices.

**Device names in local files** are the ones Windows shows. For a Bluetooth device that can be a name you or Windows gave it, such as "Anna's headphones". `error.log` and crash reports written by version 1.1.3 or earlier can hold such names too. They stay on your PC. **Before you attach one of these files to a public issue, open it and remove personal names, user names and folder paths.**

Entries not seen for 180 days are deleted automatically. The app never uploads `inventory.json`, crash reports or `error.log`.

## 3. What is not collected

The app does **not** collect or send:

- your name, user name, computer name or email address
- names of Bluetooth devices that you or Windows set, or names you give your devices in the app; records may contain the model name a device reports for itself
- serial numbers, hardware IDs (HWID) or other identifiers that point to one specific device or PC
- MAC or Bluetooth addresses
- battery percentages, except in a support report that you send yourself
- your location
- file and folder paths (paths in crash reports are masked)
- raw data exchanged with your devices, except in a support report that you send yourself and, from version 1.1.4, the first two bytes of a failed answer (section 5)
- the contents of your files, what you type, your browsing or anything else you do on your PC

Whatever version you use, the data described in this policy is **never sold**, **never used to build a profile of you** and **never used for personalized advertising or ad tracking**.

## 4. Your choices

- **Local diagnostics:** clear **Local diagnostics** (**Save diagnostics on this PC** up to version 1.1.4) under **Settings › Data**. The app then deletes the local inventory, crash reports and `error.log`, stops writing them, and stops the daily summaries.
- **Optional sharing:** turn **Share usage statistics** and **Share diagnostics** (**Send pseudonymous statistics (optional)** and **Send diagnostic summaries (optional)** up to version 1.1.4) on or off independently under **Settings › Data**. Turning an option off stops its requests immediately and removes its pending reports, random IDs and keys from your PC. For active use, the app also asks the server to delete its record.
- **When you are asked again:** Sharing is asked again only when the kind of data, its purpose or the category of its recipients changes. Other changes to the terms, such as contact details, wording or a different provider of the same category, keep your choice.
- **Support requests:** nothing is sent unless you confirm that single request.
- **Delete everything on your PC:** uninstall the app in **Settings › Apps**. For versions 1.0.2 and earlier downloaded from GitHub, run `WirelessBatteryStatus.exe --uninstall`, or delete the folder `%LOCALAPPDATA%\Wireless Battery Status\`.

## 5. What is sent

### With optional statistics on

- **Device health,** when a device is first seen or its state changes, and otherwise at most once a week: the public USB or Bluetooth vendor and product ID (or a hash of the name the device reports for itself; for an unknown device also its model name, with personal parts removed first), its type, connection and reader, the receiver it is connected to, a device icon you chose as a fixed category, whether it could be read, was charging, and whether the level was rising, falling or stable, the battery fields it declares, and up to 5 changes of that outcome in the last year, each with its day. It also holds health counters: the number of failed reads, the day of the last one, on how many days of a week the device was seen, could be read and failed, and the first app version that recorded this model. For a failed read also up to 8 short technical notes; from version 1.1.4 such a note can hold the first two bytes of up to 3 answers received on a manufacturer-specific interface, which name the kind of answer. The battery percentage is never included.
- **Technical samples:** for each device model and app version a few installations send the interface codes and report sizes of the device, without any device replies.
- **Weekly reports:** counts of device types, battery and charging outcomes, crashes, reader failures and failed deliveries, and grouped display and taskbar data (number of monitors, ranges of width, scaling and thickness, placement result). A report that could not be sent is retried for up to 14 days. No exact values, coordinates, monitor identifiers or screenshots.
- **Active use (`presence_id`),** at most once per UTC day: app version, app language, distribution channel and Windows generation, under a random ID used for nothing else. The server stores only a one-way hash of it, with the first day, the time of the last message and a yes-or-no mark for each of the last 34 days. It cannot be matched with the other records. When you turn statistics off, the app asks the server to delete the record; otherwise it is deleted after 33 days without activity. Daily totals contain no ID and are kept.

### With optional diagnostic summaries on

At most one summary per UTC day, up to 12,000 bytes: app version and Windows build, read counters for up to 20 supported and 20 unsupported USB IDs, screen sizes and scaling, the last taskbar placement result, the number of local crash reports, up to eight scrubbed crash sites (error type, place in the app and the app's own name of the part that failed, with paths removed), and counts of fixed error categories. For a crash inside a module (a DLL or program file loaded into the app, from Windows, a driver or another program), the place is the file name of that module and the position in it, for example `combase.dll+0x1A2B`, never its folder. From version 1.1.4 also, if there was something to count, places in the app's source code where an error was caught (without its message), tasks that failed, readers that stopped answering, and records that a server could not take. No device names, file paths, log messages or raw crash contents.

### A device support report, only when you confirm it

Open **Settings › Request support for a device**, select a device and the problems, press **Send**, and confirm with **Yes, send**. **Show report** opens the full report first. **No**, **Cancel**, Esc or closing the window sends nothing. The report holds at most 24 KB (up to version 1.1.3: 64 KB):

- app version, Windows build, build channel and the day; device type, connection, transport, brand and model, and the problems you picked. For Bluetooth the name the device reported for itself is used, never a name you or Windows gave it. If you type a brand or model, enter no personal name; parts such as "Anna's" are removed
- the device's interfaces, report layout, declared battery fields, product and manufacturer names and release number, and whether Windows reports a battery level for it
- from version 1.1.5, if the app knows the same device through more than one connection (receiver, cable or Bluetooth): for up to four of the other connections (`also`) the type of connection, whether it is connected, and its USB or Bluetooth product ID; for a USB connection also its product name and, while it is connected, its interfaces, declared battery fields and release number. The app decides by name and model that two connections belong to one device
- for a connected USB device: up to 32 feature reports (the first 64 bytes of each; for Razer devices only the first 9, so that no serial number is included) and up to 16 input reports that the device sends within 3 seconds on manufacturer-specific interfaces only. Keyboard, mouse and touch input is never read
- the last up to 20 battery reads of this device (result, response time and the first 32 bytes of the answer; for the usual Razer protocol only the header and the battery bytes)
- what the app knows about the device: how it is supported (`support`), its last read outcome (`health_state`, `health_error`) and, for a Logitech receiver, whether a device answered on each pairing place (`slots`)
- only for a battery level or charging problem: what the app showed, and the percentage you expected if you typed one
- a random ID for support requests. Only up to version 1.1.3 and only with statistics on, some reports also carry a one-way code that lets the developer match the vote with this installation's device health records

The app adds no serial number, MAC address or path, and writes nothing to the device. The device's own answers are included as they are: open **Show report** and press **No** if they contain something you do not want to send. Each installation counts as one vote for each issue on a device model. From version 1.1.4, a confirmed request that cannot be delivered is sent later by itself, without asking again, and is given up after 14 days.

### Random IDs

Records are stored under random **pseudonymous installation identifiers**: a one-way hash of a random key on your PC, or a random account ID without name, email or password. Statistics, support requests, diagnostic summaries and active use each have an ID of their own. The ID tells installations apart until you turn the option off or uninstall the app; the developer has nothing that links it to a person.

**Counting once:** if one area of an installation has been given two IDs, for example by an earlier version or because another provider had to take a record, the app may send one record that says these two belong together. It never connects two areas, and does so only while the option of that area is on.

### Earlier versions, until you update

Versions 1.1.0 to 1.1.3 send the same kinds of records under random account IDs. For active use they send a minimal message every 10 minutes, with a hashed random ID, the app version and the distribution channel, to a web analytics provider. Version 1.1.4 no longer uses web analytics.

### How long records are kept

- The developer keeps the pseudonymous technical records for product development, device compatibility and app stability, for at most **24 months** after they were received. On the servers of the providers they are cleaned up when needed, often within days after a verified copy exists.
- The archive is a private database on the developer's own PC, with daily and monthly backups there or on another drive of the developer. A backup can hold a deleted record for up to 12 more months. Only the developer can read them, and they are not shared.
- When you turn the statistics off, the app asks the server once to delete its active-use record. If that request does not reach the server, the record is deleted after 33 days without activity. Statistics that identify no installation are kept indefinitely.

### Your rights, legal basis and requests about data (GDPR / KVKK)

- **Legal basis:** optional statistics, active-use records and diagnostic summaries are sent only with your **explicit opt-in consent** (to the extent data protection law applies: GDPR Art. 6(1)(a) / Turkish KVKK Art. 5(1)). For a support report it is your consent, given by confirming that single request. You may withdraw consent at any time in **Settings › Data**, without affecting battery monitoring or the lawfulness of processing before withdrawal.
- **Pseudonymous records:** the records hold only technical values under random IDs. The law of some countries treats even such IDs as personal data; that is why the app asks for your consent first. The developer cannot tell which records are yours. Under **GDPR Art. 11**, the rights of access, correction, deletion, restriction and portability (Art. 15 to 20) do not apply to such records unless you supply additional information that makes the identification possible. The developer takes the same position under the Turkish KVKK. What you control is the sending (section 4).
- **You have the right to complain** to a data protection authority, for example the one of the country you live in; in Türkiye this is the Personal Data Protection Authority (KVKK).

## 6. Service providers and network access

**Service providers.** The developer uses reputable third-party cloud database, hosting and diagnostic infrastructure providers. They process the records only on behalf of the developer, under data processing agreements, and may not use them for purposes of their own. The data is not sold and not shared with anyone else.

- **More than one provider:** if one provider cannot be reached or cannot take a record, the app may send the same record to another provider of the same category, under the same choices and with the same content. With sharing off, none of them is contacted for optional records.
- **Changes:** the developer may replace or add providers of these categories without asking again, as long as the kinds of data, the purposes and the promises in this policy stay the same. On request, the developer tells you which providers are used at present (section 10).
- **International transfers:** the providers may store and process the data outside your country and outside the European Economic Area, for example in Singapore or the United States. Such transfers rely on the Standard Contractual Clauses (including EU SCCs) in the agreements with them.
- **IP address:** as with every internet connection, the provider the app connects to sees your IP address. The app does not read it and puts neither it nor your location in any record. Providers may keep technical connection logs for a limited time (IP address, the approximate place derived from it, time and address requested; sign-in services for up to a few weeks). The developer can open such logs to find faults or abuse, but does not combine them with the records or use them to identify anyone.

**When the app connects to the internet.** All connections use HTTPS.

- **Optional sharing and support requests,** as described in section 5. Before a new random ID is used, your PC may solve a short computing task, which keeps automated abuse away. Up to version 1.1.3 the app may also send short checks without any data about you to find out whether a provider can be reached; version 1.1.3 can then store once a day on which of the last 32 days it ran.
- **Updates:** the app asks the Microsoft Store service of Windows whether a newer version is available, when it starts, once or twice a day and after the PC wakes up. The request is handled by the Microsoft Store under Microsoft's privacy statement; the app adds no data of its own.
- **Rating:** from time to time the app asks whether you want to rate it. "Now" opens the Microsoft Store; "Don't ask again" stops the question. The app does not learn whether or how you rated it.
- **Report a problem:** opens the project's GitHub issue page in your web browser. The app itself sends nothing. Anything you write there is public and is handled by GitHub.
- **Versions 1.0.2 and earlier from GitHub** connected only to GitHub to check for new versions.
- **Otherwise the app does not connect to the internet.**

## 7. Advertising

The app does not currently display ads. The developer reserves the right to introduce non-intrusive advertising or sponsored content in a future version if needed, for example to keep the app free and maintained. In that case, this policy and the Microsoft Store listing will be updated first, such content will be clearly labelled, and your consent will be requested where the law requires it. The promises in section 3 stay in force: the data described in this policy is not used for personalized advertising or ad tracking.

## 8. Devices and children

The app reads the battery level and charging state of your wireless devices. It never changes persistent device settings (such as DPI, lighting, macros, key assignments or profiles) and never sends commands to unrecognized devices. It communicates with supported devices solely to retrieve their battery status. This includes temporary protocol-level session handshakes, link wake requests, or standard status and extended reporting modes where the device's protocol requires them. For a support report that you request, it reads the report layout and feature reports of that one device and writes nothing to it.

The app is not directed at children. It does not ask for or record the name, age, contact details or account of anyone, including children.

## 9. Changes to this policy

When this policy changes, the new version is published at https://github.com/EnesOZR/WBBS-App/blob/main/PRIVACY.md. The app shows changed terms before you continue to use it. A new version of the app may use another provider, technical route or interval for the same kinds of data and the same purposes. A new kind of data, a new purpose or a weaker promise in section 3 needs your consent again.

## 10. Contact

- Responsible for the data: Enes Özer (publishing as oz3R).
- Private contact for privacy questions and requests: [wbbs-app@outlook.com](mailto:wbbs-app@outlook.com). An email shows the developer your address and what you write; it is used only to answer you.
- Questions that may be public: [open an issue](https://github.com/EnesOZR/WBBS-App/issues).
- Security problems: report them privately as described in [SECURITY.md](https://github.com/EnesOZR/WBBS-App/blob/main/SECURITY.md).
