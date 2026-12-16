# Vintxge Golf Shopify custom code

The live store runs on Shopify (Tinker theme). These files are the custom code pasted into Custom Liquid sections and blocks, kept here so every change is tracked.

| File | Where it lives in the theme |
|---|---|
| home-isle-blue-spotlight.liquid | Homepage, Custom Liquid section under the hero |
| product-tidy.liquid | Product page (vx-hoodie template), Custom Liquid block under the buy buttons |
| footer-legal.liquid | Footer group, Custom Liquid section after Policies and links |

## Log
- 14 Dec 2026: Isle Blue refresh published live. Built on theme "Isle Blue Refresh Dec 2026" (id 183012098427). Spotlight with live size stock, sold out colourways hidden on the product page, trading name small print for CSL Retail Enterprises Limited. "Copy of Performance Hoodie - 2025" and "Dawn V4" removed to free a theme slot.

## House style
- Classy, condensed British English. No hyphens or dashes in copy. One "and" per sentence at most.
- Isle Blue accent #9fc7e3, hover blue #2f5d7c, black buttons, pill shapes, uppercase tracked labels.
- Every change checked on phone as well as desktop before publishing.
- 14 Dec 2026: Trading entity is CSL Retail Enterprises Limited (registered in the United Kingdom, SC839146). Named in the footer small print, Terms of Service (operator and "we"), Privacy Policy (opening and contact) and Contact information policy. Refund policy names no entity, so left as is.
- 14 Dec 2026: Published "Copy of Isle Blue Refresh Dec 2026" (id 183012229499). Added home-brand-story.liquid (story, where you'll find VX, Instagram strip) and reviews.liquid (six real customer reviews confirmed by Matthew, on the homepage under the spotlight and on the hoodie page). Old hidden review blocks stay hidden. Footer tidy CSS moved into footer-legal.liquid. Newsletter heading now "Join the VX list for new releases, offers and invites." Sold out colours remain visible on the product page.
- 15 Dec 2026: Members club stock aligned to the public hoodie (M 10, L 15, XL 8, XXL 2). New page template vx-club-2026 holds members-club.liquid (code gate 9898, hero, ticker, perks, club hoodie at £45, behind the brand, contact). Not assigned to any page yet; preview at /pages/vx-members-club?view=vx-club-2026. Matthew does not want customer accounts; members keep the code and the separate £45 product.

## 15 Dec 2026, draft "Copy of Copy of Isle Blue Refresh Dec 2026" (183013310843)
- Homepage cover: home-cover.liquid replaces the theme hero, using the shop window shot from the original VX site. 16:9 desktop, 4:5 phone, max 80vh.
- Brand story image now craig-opt so the cover shot is not used twice.
- Autoscroll (footer-legal.liquid script): reviews and "Where you'll find VX" rows glide slowly, pause on touch, hover or focus, resume after 2.5s, off for reduced motion.
- Members Club (vx-club-2026): hero matches cover proportions, ticker adds Early access, size pills plus Add to bag on the page itself (posts to cart, returns to /cart) so members no longer bounce to a separate product page. Full product details kept as a small link.
- Not live until the draft is published and vx-club-2026 is assigned to the vx-members-club page.

## 15 Dec 2026 (late), draft "Copy of Copy of Copy of Isle Blue Refresh Dec 2026" (183013343611)
- Reviews: all six marked verified, score line now "Five star rated", soft edge fade on the scrolling row.
- Global (footer-legal.liquid): company line moved to a Legal information page; announcement bar black with white small caps, one line on phones; header sits cleanly over the cover; social icons ordered Instagram, TikTok, Facebook, LinkedIn.
- Homepage: neutral cover copy (Shop the collection, Discover VX), new Explore tiles (home-explore.liquid), spotlight, reviews, Instagram strip (home-instagram.liquid). Story and "Where you'll find VX" moved to Behind the Brand. All homepage sections Full width so edges align at 1280.
- New templates: page.vx-story-2026 (story-page.liquid) and page.vx-bespoke (bespoke.liquid, Shopify contact form).
- Members: ticker now a translucent white band over the hero.
- Hidden pages created: Bespoke, Legal information. Assign templates and make visible on publish.
- House style: page width 1280, side gutter max(20px,4vw), section rhythm clamp(48px,7vw,88px), eyebrow 11px .22em caps, h2 clamp(30px,3.6vw,48px).
- Published 15 Dec 01:35. Behind The Brand on vx-story-2026, Bespoke on vx-bespoke, Legal information visible. Main menu: Shop (/collections/all), Bespoke, Members Club (/pages/vx-members-club), Our Story, Contact. Footer menu adds Legal Information and Bespoke. Refund policy rewritten (refund-policy.html), Terms section 5 points to it. Instagram tiles 1 and 4 now gary-ward-tour and deeside-proshop.

## 15 Dec 2026 08:20, round four published (theme 183014588795)
- Light announcement bar (#eaf1f6, text #1d2f3c). Global type system in footer-legal.liquid: EB Garamond display, Inter text, one size per role. Members page excluded.
- No roman numerals anywhere. No photo used twice across the site. Repeated phrases removed.
- Explore heading "Discover Vintxge Golf". Story founders aligned, pop up market removed, tour card wording neutral, V💋 video moved to Contact events (contact-events.liquid).
- Menus: Bespoke Design in main nav and footer. Footer order: Gift Cards, Bespoke Design, Check Your Size, Contact Us, Refund Policy, Privacy Policy, Legal Information. Footer "Policies and links" section hidden (duplicate links).
- Page title Bespoke Design (handle stays /pages/bespoke). Contact intro rewritten.
- Waiting on Matthew: polo and headwear photos for Bespoke grid, one replacement for an explore tile, Edinburgh reel, TikTok, V💋 highlights.

- 15 Dec 09:05: theme settings Typography, Heading and Accent fonts set to Inter (Matthew prefers Inter to EB Garamond). Body and subheading already Inter. Global CSS follows the theme heading variable.

- 15 Dec 09:20: Our Story "Where you'll find VX" back to three cards with the night video (After dark); pro shop caption made neutral ("Stocked in selected golf club pro shops across the United Kingdom."). Live.
- 15 Dec 09:40: new Events page (/pages/events, template vx-events, events-page.liquid) and Events tab in the main menu after Members Club. Events block hidden on Contact so it lives in one place. Journal tab held: the blog has one post, already featured on Our Story.
- House rule: the night is always written V💋 (V plus the Apple kiss mark emoji), never VKiss.
- 15 Dec 09:55: footer credit bar fixed (was overflowing the page bottom and leaving a white strip): 28px padding top and bottom, 18px dot.x mark, 11px .16em text, right aligned on desktop, centred on mobile. Social icons ordered by CSS: Instagram, TikTok, Facebook, LinkedIn. Note: never set a background on html; it paints over the footer section backgrounds.
- 15 Dec 10:05: Events copy "from pub golf to a full house on the dance floor". Members gate hardened: locked by default before paint, solid background, page scroll locked, members content and footer hidden until the code is entered; placeholder lightened. Shop grid: gift card ordered after the hoodie (CSS order, any product grid).
- 15 Dec 10:12: members passcode screen now sits over the locker room photo (shoes_locker_V1_2.png from Shopify files) under a dark wash.
- 15 Dec 10:20: homepage Explore, Our Story tile now the founders buggy photo (Shopify file IMG_1681_2.jpg, same shot as the May 2024 camo polo post). Members gate photo positioned 35% 85% so the VX mark on the shoe shows on desktop and phone.
- 15 Dec 10:30: Bespoke Design tile now the alignment sticks post (pulled into Shopify files from Instagram via Upload from URL: 756590114_…_n.jpg). Our Story chapter The Brand now the Instagram edit of the Ladies Navy Windsor Quarter Zip (470186273_…_n.jpg, pulled via Upload from URL), cropped right 10% by Shopify CDN to drop the VX stamp so Matthew is not pictured twice. Events card: corporate wear.
- 15 Dec 10:40: city reel (from Matthew, 8s, compressed to 720p 1.3MB, no audio) added as a fourth card "Around town" in Our Story, Where you'll find VX.
- House rule: never use the word pennant; say team or club wear.
- 15 Dec 10:55: Bespoke hero on desktop now a full portrait panel on the right (model and garment in view) with a soft fade into #121815; phone unchanged.
- 15 Dec 13:15: Bespoke cover now the alignment sticks flat lay (Instagram, stamp cropped), full width on desktop; headline full stop removed. What we make: Players Prestwick Polo, Ladies Blackheath Hoodie, Navy Verdura Bucket Hat from Instagram (stamps cropped); Accessories kept on sticks-rock so the flat lay is not used twice. On tour card made generic (no names). Members Club benefit numbers removed. Events: V💋 photo added as a second swipe slide after the video.
- 15 Dec 13:30: Bespoke cover now the full set of alignment sticks (Instagram Dbd5l6IjbP2 image 2, 758006460_…_n.jpg, stamp cropped). Accessories tile now the sticks and towel flat lay (753546104_…_n.jpg).
- 15 Dec 13:35: Events media now video and V💋 photo side by side, both always visible.
- 15 Dec 18:15: Events second photo swapped to the first image of the V💋 night post (462304666), stamp cropped off. Hoodie Isle Blue Small stock tracking turned back on (was untracked, so Small could be bought with none in stock).
- 15 Dec 18:20: Members gate now sits below the site header, so the menu stays usable before the code is entered (header raised above the gate, gate top set from the header height).
- 15 Dec 18:25: Home added as the first item of the main menu for the phone side menu; hidden from the desktop bar by global CSS in footer-legal.
- 15 Dec 21:00: Our Story founders: frames level and equal; photos zoomed inside the frames so heads match (Matthew scale 1.07 from 50% 60%, image anchored bottom; Craig scale 1.28 from the top).
- 15 Dec 21:15: Organization structured data added to the global footer section (brand, legal name CSL Retail Enterprises Limited, SC839146, founders, socials) so Google ties Vintxge Golf to CSL, not the dissolved Ltd.
- 15 Dec 21:20: Homepage SEO (Online Store > Preferences): title 'Vintxge Golf | UK Golf Apparel'; description 'Vintxge Golf is a UK golf apparel brand founded in 2022. Considered golf wear for the course and beyond, from polos to hoodies, plus bespoke team kit.'
- 15 Dec 21:35: Homepage Explore: Bespoke tile now cropped (960x1350 crop=right) to lose the Instagram stamp; Members Club tile swapped to the Hawthorne gilet putting shot (470192241, stamp cropped).
- 15 Dec 21:50: Homepage: Our Story tile now uses the navy quarter zip fairway shot; the founders by the buggy (IMG_1681_2) moved into the @vintxgegolf strip, slot 3. Members photo zoom out tried with a blurred fill and dropped (looked hazy).
- 15 Dec 22:05: Homepage Explore: Shop tile zoomed 1.2 from 50% 46%, Our Story 1.12 from 50% 95% so figures match. @vintxgegolf strip is now a slow sliding row of 8 favourites (4 in view, 2 on phones, swipe, pauses on hover); buggy photo zoomed 1.35; new posts DRNMvxrjTHc, C76tZraN9at, C74sjyXNI2N, CwS6hK4qn5n (stamps cropped).
- 16 Dec: Our Story: small titles under the founders' photo names (Golf professional, Deeside Golf Club; Elite amateur, Royal Aberdeen Golf Club). Matthew asked for Deeside to be named here, overriding the earlier no Deeside rule for this line only.
- 16 Dec: Our Story: tighter top spacing (header top padding 32 to 64px, founders block below it 28 to 48px).
- 16 Dec: Site rhythm (global, footer-legal): every custom section top padding 36 to 64px (bottom 40 to 72px where padded), Our Story header 28 to 56px; smooth scrolling; sections fade up gently as they scroll into view (off for reduced motion and in the theme editor).
- 16 Dec: VX cursor (global, footer-legal): dot and ring move together with the mouse (no trailing, no blend mode, painted once per frame) for a lag free feel; dark with a fine white edge so it reads on light and dark; ring darkens on links; text cursor in form fields; laptops and desktops only.
- 16 Dec: House rule: the VX email address is never shown on site pages; enquiries go through the contact form. Events button now links to /pages/contact (email line removed); Members note points to the contact form.
- 16 Dec: Email removed everywhere public. Refund, Privacy, Terms (two places) and Contact information policies plus the Legal information page now point to the contact form. Legal information policy links fixed (were pointing at admin.shopify.com, now vintxgegolf.com/policies/...).
- 16 Dec: Homepage cover: desktop eyebrow is the frosted pill (white outline, dark glass, Isle Blue dot); phones keep the original bottom layout with a plain narrow eyebrow (10.5px, .15em, 14px Isle Blue rule) ending before the 'l' in golf.
- 16 Dec: Homepage cover on phones: photo zoomed 1.36 from 20% 82% (shoes in frame); eyebrow is the same frosted pill as desktop, compact (10px, .14em), ending before the 'l' in golf so the model sits on the right with the suits above, clear of the headline (mirrors the laptop composition).
- 16 Dec: Homepage cover on phones: deeper lower shade plus a soft focused shade over the golf bag's VX script, so nothing peeks out under Shop the collection. Desktop unchanged.

## 16 Dec 2026: Christmas snow
- footer-legal.liquid: gentle snowfall canvas on every page (soft white flakes with a faint Isle Blue halo so they read on photos and white). Fewer flakes on phones, pauses when the tab is hidden, off for reduced motion, switches itself off from 7 January 2027, hidden inside the theme editor. Delete the "VX Christmas snow" block afterwards.
- footer-legal.liquid: frost edge under the announcement bar (fine irregular snow lip, a few small icicles, gentle twinkles). Hidden while a menu drawer is open, still animation for reduced motion, off from 7 January 2027. Delete the "VX Christmas frost" block afterwards.
