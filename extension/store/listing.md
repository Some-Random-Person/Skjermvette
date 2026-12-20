# Store listing texts

Drafts for the Chrome Web Store and Edge Add-ons forms, with the answers taken from what the code does (see `extension/CLAUDE.md`). Keep them in step with the manifest: a new permission needs a justification here before it's submitted.

Placeholders: [CONTACT ADDRESS], [PRIVACY POLICY URL] (the published `privacy-policy.md`), [DATE].

## Single purpose
Counts the websites a child uses toward the screen-time limits their parent set in Skjermvette, and blocks websites whose time is used up. It works only together with the Skjermvette agent installed on the same Windows PC.

## Permission justifications

**nativeMessaging**
The extension reports the website in the active tab, and websites playing sound, to the Skjermvette agent on the same computer, which counts the time against the child's limits. The agent replies with the websites whose time is used up. Native messaging is the only connection the extension has; it makes no network requests of its own.

**tabs**
To read the host name of the active tab and of tabs playing sound when tabs are switched, navigated, closed or start or stop playing, and to move tabs already open on a website whose time is used up to the extension's "time's up" page.

**alarms**
A 30-second alarm wakes the service worker to connect to the agent again when it isn't connected, e.g. after the agent restarts, so time keeps being counted and limits keep applying.

**declarativeNetRequestWithHostAccess**
To redirect pages on websites whose time is used up to the extension's own "time's up" page, with one rule per website from the list the agent sends. Only top-level pages are redirected; what other pages load is untouched.

**Host permission `<all_urls>`**
The websites to block are set by each parent and change during the day as time runs out, so they can't be listed in advance. Any website can be counted, and when a child's daily total is used up every website except those the parent allowed is blocked.

**Remote code**
No. All code is in the package. The extension only receives a list of host names to block from the agent.

## Data usage (Chrome Web Store "Privacy practices")
- **Collected:** Web history (host names of the active tab and of tabs playing sound, with when they were used). Nothing else: no personally identifiable information, health, financial, authentication, personal communications, location, user activity (clicks, keystrokes) or website content.
- **Where it goes:** to the Skjermvette agent on the same computer, and from there to the server the child's family runs. Never to the publisher.
- **Certifications:** not sold to third parties; not used or transferred for purposes unrelated to the single purpose; not used or transferred to determine creditworthiness or for lending.
- Privacy policy: [PRIVACY POLICY URL]

## Notes for the reviewer
The extension does nothing on its own: it needs the Skjermvette agent (Windows), which registers the native messaging host `no.skjermvette.agent`. Without it the extension keeps trying to connect and blocks nothing. Source code: https://github.com/Some-Random-Person/Skjermvette (folder `extension/`). [Say how a reviewer can try it, e.g. a test install, if the store asks.]
