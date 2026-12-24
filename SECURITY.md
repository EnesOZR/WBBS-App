# Security policy

## Supported versions

Only the latest version, available from the [Microsoft Store](https://apps.microsoft.com/detail/9P5PXP9CDGP7), receives fixes. The Microsoft Store keeps the app up to date.

| Version | Supported |
|---|---|
| Latest Microsoft Store version | ✅ |
| Older versions, including 1.0.2 and earlier from GitHub | ❌ |

## Reporting a vulnerability

Please do not open a public issue for security problems.

Report it privately instead: open the **Security** tab of this repository and select **Report a vulnerability**. Include the app version, what you found and, if possible, the steps to reproduce it.

You will get a reply within 7 days. Once the problem is confirmed, a fixed version is released and the report is published together with it.

## What the app does

- **Network:** by default, the app only checks for updates through the Microsoft Store. If you enable optional anonymous statistics or optional daily diagnostic summaries (or manually send a device support report), the app connects over HTTPS to the developer's two projects at Supabase, using random technical IDs only. Versions 1.1.0 to 1.1.3 connect to Google Firebase and Google Analytics instead, and version 1.1.3 to Supabase when the network blocks Firebase. All optional sharing can be turned off in **Settings › Data**.
- **Devices:** the app never changes persistent device settings (such as DPI, lighting, macros or profiles) and never sends commands to unrecognized devices. It communicates with supported devices solely to retrieve their battery status. This includes temporary protocol-level session handshakes, link wake requests, or standard status and extended reporting modes where the device's protocol requires them.
- **Permissions:** the app runs as a normal user and writes only to its own private app storage, encrypting local inventory and telemetry state files with Windows DPAPI. It starts with Windows through its package; turn this off in **Settings › Apps › Startup**.
- **Data:** local diagnostic files stay on your PC. See [PRIVACY.md](PRIVACY.md).
