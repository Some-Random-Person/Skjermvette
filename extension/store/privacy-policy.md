# Skjermvette browser extension: privacy policy

_Draft, not yet in effect. Last updated: [DATE]._

Skjermvette is a screen-time manager for families. Parents run their own Skjermvette server and set how much time their child may spend on apps and websites each day. This browser extension is one part of the Skjermvette agent, which parents install on their child's Windows PC.

This policy covers the extension. In short: **the extension sends nothing to us or to anyone else on the internet.** It only talks to the Skjermvette agent on the same computer, and the agent only talks to the server the family set up.

## What the extension reads
- **The website in the active tab.** Only the host name, e.g. `www.youtube.com`. Not the full address, the page title, what's on the page, or anything typed into it.
- **The websites in tabs that are playing sound.** Again, only their host names.
- **Which browser it's running in** (Chrome or Edge).
- **The host names of other open tabs**, only when the list of blocked websites changes, to move tabs already open on a blocked website to the "time's up" page. This check happens in the browser, and these host names aren't sent anywhere.

It doesn't read anything from pages that aren't websites (a new tab, the browser's settings), and it doesn't read history, bookmarks, cookies, passwords, form data or downloads.

## What it does with it
- It passes those host names to the Skjermvette agent on the same computer, through the browser's native messaging. Nothing goes over the network from the extension itself.
- The agent counts the time against the child's limits. Time on a website counts toward the matching app, e.g. `youtube.com` toward YouTube.
- The agent sends the extension a list of websites whose time is used up. The extension redirects those websites to its own "time's up" page. The browser keeps that list so it still applies when the agent can't be reached.

## Where the data goes after that
The agent sends usage to **the Skjermvette server the family runs or chose**, never to the extension's publisher. For each use it sends the host name, when it started, how long it lasted, and which device and child it was. The parents see this in their dashboard.

The family's server keeps this data until the parents delete it. Deleting their account removes the family's children, devices and usage from that server. Whoever runs the server is responsible for it. For most families, that's the parents themselves.

## What we, the publisher, receive
Nothing. The extension and the agent have no analytics, tracking, advertising or crash reporting, and they don't contact any server run by us. We don't sell or share data with anyone, and we don't use it for anything else.

## Children
The extension is installed by a parent on their child's computer, as part of a parental-controls program the parent chose. It collects only what's described above, and only for the parent's own server.

## Changes
If this policy changes, the new version will be published at this address with a new date. A change that sends data anywhere new would need a new version of the extension.

## Contact
[CONTACT ADDRESS]. The source code is public at https://github.com/Some-Random-Person/Skjermvette.
