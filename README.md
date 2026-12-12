# Strike Lite

A CS-style 5v5 bomb-defusal shooter you play with friends.

## Download

Get **`StrikeLiteLauncher.exe`** from the [latest release](https://github.com/chipisherecan/Strike-lite/releases/latest)
and run it. You don't need to sign up anywhere to download it. The launcher installs the game into
`%LOCALAPPDATA%\StrikeLite` and updates it automatically every time it opens. Windows may warn about an unknown
publisher because the exe isn't code-signed (More info > Run anyway).

## Your inventory

In the game, open **Inventory** and **Create account** (a username and a password of 8+ characters). Sign in on any
PC or browser and your credits, cases, skins and rank come with you: on the Strike Lite server (the launcher's
**PLAY**), in a game on your own PC, and in games you host for friends. What you earn in any of them goes into your
account.

Have skins from an older version on your PC? Start **Play on this PC** in the launcher and create your account there:
they move into it.

## Playing with friends

The host clicks **Get link** in the launcher (or **Invite friends** in the game menu) and sends the link it copies.
Friends open the link in Chrome or Edge: no VPN, no admin rights and nothing to install. The link works while the
host's launcher is open; each time the host restarts the game, there is a new one.

The link runs through Cloudflare's free tunnel service (or localhost.run if Cloudflare is blocked), so game traffic
passes through them, encrypted between each player and the service. Only people with the link can join, and friends
never see the host's IP address. Some school or office networks block these services.

**Same network or your own VPN:** turn on **Allow direct LAN / VPN connections** on the launcher's **LAN & VPN**
page and share the address shown under it. Windows then asks to allow Node.js through the firewall, which needs admin on many PCs.

This repository only hosts the game's releases.

## Online server (free)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/chipisherecan/Strike-lite)

The button starts a free Strike Lite server on Render that always runs the newest release (`server/Dockerfile`, `render.yaml`). On the free plan it sleeps after 15 minutes with nobody playing and takes about a minute to wake up. Render's free plan wipes the server's disk whenever it restarts, so give it a database for accounts: make a free [Neon](https://neon.com) Postgres project and set its connection string as the environment variable `DATABASE_URL` on Render. Without it, ranks and inventories reset whenever the server restarts. To update it to a new release, use **Manual Deploy > Deploy latest commit** on Render.
