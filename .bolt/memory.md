# Project memory

## Product intent & audience

- "Mini Cookies" creator program/platform with marketing pages: home, careers, referrals, FAQs, leaderboard, about, earnings, how it works, three case studies, privacy policy, terms of service.
- Audience: prospective creators; primary conversion goal is driving users to the application form on the home page.
- Home page sections include an earnings calculator and a testimonials section; the application form section is the final conversion point (headline: "One Message Can Change Everything").

## Brand personality & voice

- Action-oriented, creator-focused, encouraging tone; uppercase imperative CTAs (e.g., "APPLY NOW").
- Conversational, low-pressure application messaging ("chill conversation," "no commitments yet").
- Tagline under the logo: "what every creator is looking for".

## Visual design & UX direction

- No logo in navbar (desktop or mobile); a single large centered logo sits in flow above content on all pages, clickable to home; homepage keeps large hero logo on mobile; tagline scales to one line on mobile, unchanged on desktop.
- Tight logo-to-first-headline padding on all pages except home (home keeps original hero spacing).
- Section headlines: large bold italic with selected words highlighted in pink; numbered divider bar atop each section.
- Pink as primary accent (highlights, primary buttons, pill labels); outlined buttons for secondary actions; subtle dark borders on media frames.
- Apply buttons: pink primary style, centered under section content — present under both earnings-page sections, under each How It Works section, and under the FAQ boxes.
- Testimonials: 2-per-row grid of four vertical 9:16 video placeholder boxes with pink pill labels, outlined "Case Study" buttons, centered "APPLY NOW" below.
- How It Works has four sections: 6-step process, team, growth blueprint, and a final section with its own apply button.

## Decisions, constraints & rationale

- All "Apply Now" buttons site-wide link to the home-page application form anchor (single conversion path). Cross-page anchor links initially landed at the top of the home page because the SPA renders content after navigation, so the browser's auto-jump fired too early; fixed by having the home page re-run the scroll to the form after load (and again after images load, which can shift layout).
- Careers role application buttons, the case-study submission form, and the referrals page's own form are intentional exceptions — they link to their own flows, not the home-page form. Referrals "Refer Now"/applicant buttons (sections, menu bar, footer) lead to the referral form; careers applicant buttons (sections, menu bar, footer) lead to the careers form.
- Apply buttons reuse the shared button component for consistency.
- Logo placement via shared layout for cross-page consistency; reduced non-home spacing rationale: gap read as empty.
- Standalone CTA section deleted; copy relocated to application form section.
- Testimonial video boxes are intentional empty placeholders — do not add video players yet.
- Build/lint/type checks pass after anchor-scroll fix and prior apply-routing/logo/referrals/careers/spacing/tagline updates.

## Open questions & assumptions

- Testimonial video sources and case study link targets undefined.
- Exact testimonial copy beyond placeholders pending; referrals page content details not fully documented.
- Confirmed: home-page application form is the destination for all site-wide Apply buttons; careers and referrals keep their own forms for their applicants.