# Item Piles: Auctioneer Changelog

## Version 0.5.0

- Added full support for Foundry VTT v14, the module now declares v14 as its minimum, verified and maximum compatibility
- Removed the `socket` manifest flag and the `socketlib` module requirement, which the module no longer uses
- Added the English language file to the module manifest
- Fixed the module manifest's `library` field being a string instead of a boolean
- Updated the build configuration to match Item Piles: Vite 5, `@sveltejs/vite-plugin-svelte`, `@typhonjs-fvtt/runtime` 0.2.0 and `@typhonjs-fvtt/standard` 0.2.0
- The module now builds to `dist/item_piles_auctioneer.js` and `dist/item_piles_auctioneer.css`, and the release workflow packages the `dist` folder
- Updated the application shell import to the runtime 0.2.0 path
- Added an ESLint configuration
- Fixed the cancel auction and relist auction dialogs using the deprecated `Dialog` API, they now use `DialogV2`
- Fixed item previews using the removed `_getSheetClass` and `_render` methods, they now open the item sheet with `item.sheet.render`
- Fixed the log search dropping matches when searching for more than one word, every word must now match the entry or one of its events
- Fixed the Browse tab dividing by zero when the items per page setting is `0`
- Fixed the actor dropdown in the bottom bar not refreshing when actors are created, deleted or updated, or when a user connects
- Fixed the auctioneer actor being selectable as the acting character in the bottom bar (issue #3)
- Fixed the `canInspectItems` flag being read as `canInspectItem`, which hid the item preview button
- Fixed bids being saved with the auction's `uuid` instead of its `auctionUuid`
- Fixed the calendar hook unsubscribing from `simple-calendar-date-time-change` instead of `updateWorldTime`
- Fixed the item added notifications showing the wrong item name and count
- Fixed the auction fee turning into `NaN` when the fee setting was unset
- Fixed cancelling auctions when there was nothing to cancel
- Fixed relisting an auction that no longer exists, it now warns that the auction cannot be relisted
- Fixed bid and buyout flags not being cleaned up because they have no `uuid`, entries are now matched by `id` when present, and missing users or entries no longer throw
- Fixed `isPriceHigherThan` comparing individual currencies instead of the total price
- Fixed the auction fee migration skipping auctions without a price
- Fixed claimed buyouts being logged against the wrong date property
- Fixed the actor dropdown being cut off by the window shell's `contain` rule
- Fixed the active window check using `Application.RENDER_STATES`, which no longer exists on Foundry v14, it now uses `foundry.appv1.api.Application.RENDER_STATES`
- Fixed the auctioneer window not resolving its promise when closed
- Tweaked the `.gitignore` to match the new build output
- Added screenshots and a compatibility section to the README
