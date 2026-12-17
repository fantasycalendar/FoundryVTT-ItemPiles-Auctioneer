# Item Piles: Auctioneer

![Latest Release Download Count](https://img.shields.io/github/downloads/fantasycalendar/FoundryVTT-ItemPiles-Auctioneer/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge) [![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Fitem-piles-auctioneer&colorB=006400&style=for-the-badge)](https://forge-vtt.com/bazaar#package=item-piles-auctioneer)  ![Foundry Core Compatible Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fgithub.com%2Ffantasycalendar%2FFoundryVTT-ItemPiles-Auctioneer%2Freleases%2Flatest%2Fdownload%2Fmodule.json&label=Foundry%20Compatible%20Version&query=$.compatibility.minimum&colorB=orange&style=for-the-badge) ![Foundry Core Supported Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fgithub.com%2Ffantasycalendar%2FFoundryVTT-ItemPiles-Auctioneer%2Freleases%2Flatest%2Fdownload%2Fmodule.json&label=Foundry%20Verified%20Version&query=$.compatibility.verified&colorB=orange&style=for-the-badge) ![Latest Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fgithub.com%2Ffantasycalendar%2FFoundryVTT-ItemPiles-Auctioneer%2Freleases%2Flatest%2Fdownload%2Fmodule.json&label=Latest%20Release&prefix=v&query=$.version&colorB=red&style=for-the-badge)

---

<img src="https://app.fantasy-calendar.com/resources/computerworks-logo-full.png" alt="Fantasy Computerworks Logo" style="width:250px;"/>

A module made by [Fantasy Computerworks](http://fantasycomputer.works/).

Other works by us:

- [Fantasy Calendar](https://app.fantasy-calendar.com) - The best calendar creator and management app on the internet
- [Sequencer](https://foundryvtt.com/packages/sequencer) - Wow your players by playing visual effects on the canvas
- [Item Piles](https://foundryvtt.com/packages/item-piles) - Drag & drop items into the scene to drop item piles that you can then easily pick up
- [Tagger](https://foundryvtt.com/packages/tagger) - Tag objects in the scene and retrieve them with a powerful API
- [Token Ease](https://foundryvtt.com/packages/token-ease) - Make your tokens _feel good_ to move around on the board
- [Rest Recovery](https://foundryvtt.com/packages/rest-recovery) - Automate most D&D 5e long and short rest mechanics

Like what we've done? Buy us a coffee!

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/fantasycomputerworks)

---

## What is Item Piles: Auctioneer?

This module allows you to create self-sustained auction houses. Players can create auctions, bid on existing auctions, claim auctions that they have won, renew or renew expired auctions they have created.

## Screenshots

The screenshots come from Foundry VTT 14 with the dnd5e system and Item Piles: D&D 5e, which supplies the currencies shown in the window.

![The Browse tab with three posted auctions](docs/screenshots/auctioneer-browse.png)

*The Browse tab lists every auction in the house with its time left, seller, visibility and price.*

![Creating an auction from the Auctions tab](docs/screenshots/auctioneer-create.png)

*Creating an auction: drop an item in the sidebar, set its duration and prices, then post it.*

![Bidding on a listed auction](docs/screenshots/auctioneer-bid.png)

*Bidding: pick the acting character in the bottom bar, expand an auction and enter the bid.*

## Compatibility

- Foundry VTT v13 and v14 (verified on 14.371).
- Requires [Item Piles](https://foundryvtt.com/packages/item-piles) 3.0.10 or newer.

The auctioneer window is still a legacy Application V1 application. Foundry deprecated that framework in v13 and will remove it in v16, so the window works on v14 but the interface will have to move to Application V2 before v16.
