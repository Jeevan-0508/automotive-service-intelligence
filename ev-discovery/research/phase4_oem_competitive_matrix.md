# Phase 4 OEM Competitive Matrix

## Scope and evidence rule

Sixteen OEM apps were reviewed using official manuals, support pages, product pages, privacy notices and developer documentation. “Not documented” means the reviewed official source did not establish the behavior; it does not prove the app lacks it.

Legend: UA = user acknowledgement; BA = backend/log evidence; T = explicit timestamp; F = freshness/stale signal; X = failure explanation; O = offline behavior.

| OEM/app | Verified remote functionality | Receipt/state evidence found | Invalidation verdict |
|---|---|---|---|
| BMW / My BMW | Lock/unlock, climate, horn/flash, windows/doors, charge/fuel/range, location, service | BA/history retention documented; no clear user-visible command timestamp, stale indicator or offline fallback | Partial prior art; not fully invalidated |
| Mercedes-Benz app | Status, lock/unlock, windows/sunroof, climate, charging, finder | Vehicle feedback and some event times documented; no general error UX or offline fallback | Partial prior art |
| Volkswagen app | Lock/unlock, climate, charging, doors/windows, location, horn/flash | Climate/horn success notifications documented; no clear command age indicator | Partial prior art |
| Audi / myAudi | Lock/unlock, climate, charging, location, horn/flash, alarm | Executed action and timestamps documented; latest state overwrites prior state; historical “last vehicle contact” UI | Strong partial prior art |
| Porsche / My Porsche | Lock/unlock, preheat/cool, status, location, charging | Lock icon changes and vehicle status; no clear command timestamp or stale-age indicator | Partial prior art |
| Škoda / MyŠkoda | Lock/unlock, charging, climate, status, parking position | Status and controls; historical official UI showed update age, but no complete receipt established | Partial prior art |
| Hyundai / Bluelink | Lock/unlock, remote start/stop, climate, charging, location, preconditioning | Explicit processing and success result; latest status and connection status | Generic acknowledgement already exists |
| Kia / Kia Connect | Climate, charging, doors/windows, seats, conditioning, location, status | Push notifications and execution preconditions; no command timestamp/stale age found | Partial prior art |
| Tesla app | Lock/unlock, climate, charging, location, windows, trunk, horn/flash | Completion notifications and issue notifications; no unified timestamp/freshness receipt | Partial prior art |
| Ford / FordPass | Lock/unlock, remote start, location, status, preconditioning, charging | Connection checks and preconditions; no documented command receipt or last-updated field found | Not invalidated, but data incomplete |
| Toyota app / Remote Connect | Lock/unlock, start/climate, status, location, charging | Active/Pending/Failed setup states; last-known location; no command receipt timestamp | Partial prior art |
| Volvo Cars app | Lock/unlock, climate, location, charging/timers, horn/flash | Status display; both app and vehicle need internet; no command result/timestamp found | Not invalidated |
| Polestar app | Climate, lock/unlock, location, charging, schedules, software status | Current lock/status; no receipt timestamp or stale age found; connectivity required | Not invalidated |
| Renault / My Renault | Charging, HVAC, location, horn/lights, locking, windows | Action-status notifications, “data updated at”, started/in-progress/stopped and some error codes | Strong partial prior art |
| Nissan / MyNISSAN | Lock/unlock, remote start/climate, horn/lights, status, location, charging | Explicit success/failure and command status; “last updated” documented in EV material | Strong prior art |
| GM/Chevrolet / myChevrolet | Remote start/climate, lock/unlock, horn/lights, location, diagnostics, EV charge | Command History exposes errors and resolutions; status screen shows last updated and connection status | **Generic concept effectively invalidated** |

Official evidence includes [BMW Remote Control](https://www.bmw.com/content/dam/bmw/marketAU/bmw_com/pdf/BMW_CD_TC_AU-EN_2025.03_Final.pdf.asset.1748330566121.pdf#page=42), [Audi data notice](https://www.audi.com/en/data-protection-notice-regarding-audi-connect-17148), [Hyundai Bluelink app](https://owners.hyundaiusa.com/us/en/resources/technology-and-navigation/getting-to-know-the-redesigned-myhyundai-app), [Mercedes Vehicle Status API](https://developer.mercedes-benz.com/apis/vehicle_status/docs), [Porsche remote lock/unlock](https://ask.porsche.com/us/en-US/lock-unlock/), [Kia Connect](https://connect.kia.com/eu/product-information/app-services/), and [GM remote commands](https://www.chevrolet.com/support/vehicle/smartphone-connections/mychevrolet-mobile-app/remote-commands).

## Invalidation conclusion

State Receipt Lite is invalidated if defined as “show whether a remote command succeeded and show the latest vehicle status.” Those components already exist under Remote Status, Command History, Remote Command Status, Last Updated, Success/Failure Notification and Charging/Climate Status.

It is not fully invalidated only if defined as a cross-function evidence contract preserving:

`requested → backend acknowledged → vehicle acknowledged → observed state → observation time → freshness/stale/unknown → failure explanation → safe next action`

That narrower contract is not yet demonstrated as a buyer-valued product and depends on OEM event correlation.
