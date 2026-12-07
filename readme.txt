=== Aussie Verified Badge ===
Contributors: aussieverifiedau
Tags: badge, trust, verification, australia, abn
Requires at least: 6.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.2.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Show customers you're a verified Australian business. Register free, connect this site, and your badge shows on every page. No code needed.

== Description ==

Aussie Verified checks that your business has an active ABN, is based in Australia, and owns its website and email. This plugin shows your badge on your WordPress site. Visitors can hover over it, or tap it on a phone, to see what's been verified and open your verified profile.

Not verified yet? [Verify your Australian business free at aussieverified.com.au](https://aussieverified.com.au/signup). Registering takes about 2 minutes.

* New to Aussie Verified? Click "Register free and connect" under Settings → Aussie Verified. You register your business on [aussieverified.com.au](https://aussieverified.com.au) and come straight back, connected.
* The plugin adds the verification tag to your site, so this website verifies without touching code.
* Choose where the badge goes: centred at the bottom of every page, floating in the bottom-right or bottom-left corner, or only where you place the [aussie_verified] shortcode.
* The badge keeps showing even if a visitor's network can't reach aussieverified.com.au: the plugin keeps the latest verified details on your site for up to 3 days.
* Works with block themes and classic themes.

== Installation ==

1. Install and activate the plugin.
2. Go to Settings → Aussie Verified.
3. Click "Register free and connect" (or "I already have an account"), choose your business, and you're brought back here, connected.

Prefer to set it up by hand? Open "Enter your AVID and site code instead" and paste both from your Aussie Verified dashboard.

Need help? See the [setup guide](https://aussieverified.com.au/help/add-your-badge).

== Frequently Asked Questions ==

= Where do I find my AVID and site code? =

On your Aussie Verified dashboard. Your AVID is next to your ABN and looks like XQWD-34ED. The site code is in the Badge step, under this website.

= The badge isn't showing =

It shows once your business is verified: ABN, business email and this website. Settings → Aussie Verified shows what's left. If you use a caching plugin, clear its cache after connecting, then click Check again.

= Is it free? =

Yes. Verification, your badge and your verified profile are free. Pro is optional: $49 a year or $5 a month, and the first 500 businesses keep $49 a year for as long as they stay.

= What does Pro add? =

Your brand colours on your badge, your own handle (aussieverified.com.au/@yourname), a verified phone number for one-tap calling, and your business page as a link in bio with your logo, buttons, deals and socials.

== Screenshots ==

1. Your verified badge at the bottom of every page.
2. Visitors hover or tap the badge to see what's been verified.
3. Connected: your business, this website and where the badge goes.
4. Register free and connect, right from WordPress.
5. With Pro: your colours on the badge, your own @handle, a verified phone number and your page as a link in bio.

== External services ==

This plugin connects to Aussie Verified (https://aussieverified.com.au), the service that verifies your business. It's needed to show your badge and verify your website.

Terms of service: [https://aussieverified.com.au/terms](https://aussieverified.com.au/terms)
Privacy policy: [https://aussieverified.com.au/privacy](https://aussieverified.com.au/privacy)

* When you click "Register free and connect", your browser opens aussieverified.com.au with this site's address and a one-time code. After you choose your business, you're sent back here with your AVID and this website's site code.
* Your WordPress server asks aussieverified.com.au for your badge details (using your AVID and this site's address) about every 6 hours, and for your status (using the site code) when you open the settings page. When you connect or click "Check again", it asks Aussie Verified to check this website's homepage for the verification tag.
* Visitors' browsers load the badge image from aussieverified.com.au, and, if the saved details are more than 3 days old, the badge details too. No information about your visitors is collected or sent, apart from what any browser sends when loading an image.

== Changelog ==

= 1.2.4 =
* Badge output is escaped and its styles are loaded the WordPress way. No inline scripts.

= 1.2.3 =
* The badge always checks with aussieverified.com.au. The Service address setting is gone.

= 1.2.2 =
* The badge's details card is no longer cut off by theme sections. It shows only when all of it fits; otherwise a tap opens your verified page.

= 1.2.1 =
* The badge, its card and the settings page use Aussie Verified's updated colours and corners.
* The Pro panel lists what Pro now includes.

= 1.2.0 =
* Register free and connect from WordPress: no more copying codes.
* The plugin adds the verification tag, so your website verifies on its own.
* Settings show your business, whether this website is verified, and what's left to do.
* The badge script is included with the plugin, and the badge keeps showing for up to 3 days if Aussie Verified can't be reached.
* If the badge can't load at all, it says it couldn't check, rather than claiming "verified".
* New placements: floating in the bottom-right or bottom-left corner.

= 1.1.0 =
* Site code: each website has its own badge code. It verifies the website, and the badge says so if it's copied to another site.

= 1.0.0 =
* First release.
