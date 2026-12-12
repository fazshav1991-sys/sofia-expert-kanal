# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, deployed on GitHub Pages (user's explicit choice). No backend,
no build step. Form delivery and payment must therefore be handled by external
services (Google Apps Script → Telegram; Payme/Click payment link).

## Users

Primary: people aged 18–60 in Tashkent, women and men, looking for a qualified
cosmetologist. Two distinct jobs inside that range:

- younger visitors (18–30): acne, skin texture, "what is actually wrong with my skin";
- older visitors (30–60): anti-aging, pigmentation, maintaining results.

Arrival context: most come from the Telegram channel
(@sofiamulladjanovakosmetolog) or Instagram (@expert_sofia.mulladjanova), on a
phone, mid-scroll. They are evaluating whether this specialist is credible and
what it costs before contacting anyone.

Language: both Uzbek and Russian are real reading languages for this audience;
neither is secondary. The visitor switches, the site remembers.

## Product Purpose

A single-page consultation site that (1) presents Sofia Mulladjanova completely —
who she is, her qualifications, her method, her services and their prices — and
(2) converts the visitor into a booked, prepaid in-office consultation by taking
their name, surname and phone number.

Success = a filled booking form plus a completed minimal prepayment, not a page view.

## Positioning

Sofia Mulladjanova — Integrative Aesthetic Medicine.

User-stated facts that define the difference (to be preserved, not embellished):

- cosmetologist **and** a holder of higher pharmaceutical education (farmatsevt);
- has taught — gave lectures/classes in the field;
- trained abroad in cosmetology; the user states her technique/approach is not
  otherwise practiced in Uzbekistan;
- integrative approach: a skin problem is treated together with its internal
  causes (nutrition, hormones, lifestyle), not only from the outside;
- individual treatment plan per client, not one protocol for everyone.

The pharmacist background is the claim a neighboring cosmetologist cannot
truthfully copy: she knows what is inside the product she applies.

## Operating Context

- Consultations happen **in the office only**. No online/video consultation.
- Booking flow: visitor reads → chooses service → fills form (name, surname,
  phone) → pays a minimal prepayment through a Payme/Click link → Sofia receives
  a Telegram notification and confirms the time.
- Existing properties the site must connect to: Telegram channel
  `@sofiamulladjanovakosmetolog` (5 science-sourced posts daily, automated by this
  repository) and Instagram `expert_sofia.mulladjanova`.

## Capabilities and Constraints

- Two languages, UZ and RU, switchable in-page without reload; choice persisted.
- Services **with prices** displayed openly (user's explicit decision).
- Booking form posts to a Google Apps Script endpoint that forwards to Telegram;
  the bot token must never appear in client-side code.
- Payment is an outbound Payme/Click link — the site cannot process payment itself.
- Must work well on a phone first; mobile is the dominant entry point.
- Client's photo will be supplied by the user and placed in the site.

Explicitly undecided, to be filled by the user and never invented:
phone number, office address, working hours, real price figures, the Payme/Click
link, number of years of experience, names of specific certificates/institutions.

## Brand Commitments

- Name and byline: **Sofia Mulladjanova — Integrative Aesthetic Medicine**.
- Links to the Telegram channel and Instagram must be present.
- Pinned visual constraint from the user: **sky blue + white + black**, minimalist,
  aesthetic, appropriate to a cosmetologist.
- A real photograph of the cosmetologist is part of the page (user supplies it).

## Evidence on Hand

- Real: the Telegram channel and its content method — every post rewritten in
  Uzbek from NIH/NIAMS and MedlinePlus sources with the source linked
  (`manbalar.json`, `manba_post.py` in this repository). This is verifiable proof
  of the evidence-based positioning.
- Real: Instagram account.
- **Not available yet** — must be marked as placeholder wherever used, never
  presented as fact: client testimonials, before/after photographs, certificate
  images, price figures, address, phone, working hours, years of experience.

## Product Principles

1. **Credibility is shown, not asserted.** Qualifications, method and sources do
   the persuading; adjectives do not.
2. **Price is visible.** Hiding the number to force a call is rejected by this
   audience; openness is the trust move.
3. **One action.** Every section leads to the same place: book a consultation.
4. **Two equal languages.** Russian is not a translated afterthought of Uzbek.
5. **Phone first.** The page is designed for a thumb, at arm's length, mid-scroll.
6. **Nothing invented.** Where a fact is missing, the placeholder is visible to
   the owner and never phrased as a claim to the visitor.

## Accessibility & Inclusion

Audience spans 18–60, so body text stays large and contrast stays high; the page
must remain usable at 200% zoom and readable in daylight on a phone screen.
Uzbek and Russian text must both set correctly (Cyrillic and Latin).
