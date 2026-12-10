# HDYC 2027: deploy and go-live guide

## 1. Website files
Upload everything in this folder to your GitHub repo (replace existing files). Netlify redeploys by itself.
New pages: guide, speakers, my-group, cards, desk. Rebuilt: index, programme, pass, donate, register,
dashboard, treasury, scan, badges, game, network. `assets/site.js` and `sw.js` are updated too.

## 2. Database (Supabase, SQL Editor). Run in this order. Skip any you already ran successfully.
| # | File | What it does |
|---|------|--------------|
| 01 | sql/01_speakers.sql | speakers table |
| 02 | sql/02_scan_fix.sql | scanner stores period, note, override |
| 03 | sql/03_security_fix.sql | blocks anonymous users from staff functions (run its 3 parts one at a time) |
| 04 | sql/04_rls_fix.sql | row-security rules, closes two leaking views |
| 05 | sql/05_policy_fix.sql | speakers and team list rules |
| 06 | sql/06_game_fix.sql | game answers and prizes checked on the server |
| 07 | sql/07_my_group.sql | "My group" page function |
| 08 | sql/08_cards_system.sql | pre-printed cards (needs 02) |
| 09 | sql/09_desk.sql | parish payment desk, bulk cards, numbered codes, delete batch, more security guards (needs 08) |
| 10 | sql/10_optional_sms.sql | only if you use SMS |
| 11 | sql/11_later_momo_payments.sql | only when you add online payments |

Take a backup first: Supabase > Database > Backups, and download the Dashboard "Exports" CSVs
(All registrations, All payments).

## 3. Edge Functions (only for SMS and online payment, both optional for launch)
supabase/functions/send-sms and supabase/functions/momo-pay. Turn "Verify JWT" off for both.
Secrets go in Supabase, never in GitHub.

## 4. Dry run on a phone (do this before opening to the public)
1. Register a test person; open the pass; the programme, guide and speakers load.
2. Parish Desk: pick the parish, record the fee, print the receipt, give a card, print the packet slip.
3. Scan the card at the gate, then at a meal (D1-lunch). Scan again: "Already scanned".
4. Cancel the card (Cards > Give a card > Lost), scan it: "Card cancelled". Give a new card.
5. Treasury: approve a test claim; open the Daily Closing report.
6. Dashboard > Exports: download "All registrations"; check phone numbers keep the leading 0.
7. Delete the test people, payments, claims, scans and test card batches (Cards > Stock > Delete blank).

## 5. Cards: 3,000 cards plan
- Cards are numbered: HDYC-P-0001, HDYC-L-0001, HDYC-O-0001, HDYC-C-0001 (Participant, Youth Leader,
  Organizing Team, Clergy). Make batches of up to 500; print on a laptop; save each batch as PDF.
- Keep cards in boxes in number order. After a parish pays, use Parish Desk > "Give cards to selected"
  and print the packet slip: it lists the card numbers to pull, in one run (e.g. 0101 to 0140).

## 6. Money: two separate accounts
- Individual fees (UGX 10,000 each): Parish Desk / Command Center. Mobile Money, cash or bank.
- Parish contribution (UGX 1,000,000 Kibaale parishes, 400,000 others): bank deposit, tracked in the
  Command Center "Parish" tab. It does NOT pay people's individual fees.
