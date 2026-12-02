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

- **Network:** the app doesn't connect to the internet. Updates are delivered by the Microsoft Store.
- **Devices:** the app only sends read-only requests (battery level, charging state) to supported devices. Unknown devices are never sent any commands.
- **Permissions:** the app runs as a normal user and writes only to its own private app storage. It starts with Windows through its package; turn this off in **Settings › Apps › Startup**.
- **Data:** diagnostic files stay on your PC. See [Privacy](README.md#privacy).
