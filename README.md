<div align='center'>@DG_BAHIRAVA</div>

<p align="center">
  <img src="https://files.catbox.moe/asdqby.jpg" width="180" alt="@DG_BAHIRAVA"/>
</p>

<div align='center'>

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub](https://img.shields.io/badge/source-GitHub-black.svg)](https://github.com/bahiravamalli-tech/-DG_BAHIRAVA-Baileys)
[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](package.json)

A WebSockets library for interacting with WhatsApp Web, maintained under the **Bahirava** brand.
This project is a fork built on top of [Baileys](https://github.com/WhiskeySockets/Baileys) by WhiskeySockets.

</div>

---

## Installation

Requires **Node.js 20+** (this package is ESM-only; see [Import](#import)).

Directly from GitHub:
```bash
npm install github:bahiravamalli-tech/-DG_BAHIRAVA-Baileyste sync and attaches `cstoken` on private sends that have no `tctoken`. Disable per message with `{ cstoken: false }`.

The newsletter implementation is the one from WaBail (`lib/Socket/newsletter.js`) and is used unchanged.

## Private chat vs group notes

- Reply to `msg.key.remoteJid` as-is. In private chats it can be `@lid`; the phone-number form is in `msg.key.remoteJidAlt`.
- In groups the sender is `msg.key.participant` (alt in `msg.key.participantAlt`).
- If a send to a user cannot resolve any of the recipient's devices, `relayMessage` now throws `421` instead of silently reporting success.

# Credits

PouCode is a fork of [Baileys](https://github.com/WhiskeySockets/Baileys), originally created by
[Adhiraj Singh](https://github.com/adiwajshing) and maintained by the WhiskeySockets community.
All credit for the underlying protocol implementation goes to the original authors and contributors.
See [LICENSE](LICENSE) for the full license text and copyright notices.

# Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on reporting issues and submitting pull requests.

# Disclaimer

This is **not** an official WhatsApp product. Use of this library to send bulk or unsolicited messages
may violate WhatsApp's Terms of Service and can result in your number being banned. Use responsibly.
