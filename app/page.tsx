"use client";
import { useState } from "react";
import Comments from "./components/Comments";
import { POSTS } from "./lib/posts";

type EntryType = "instant" | "sweepstakes";

interface Listing {
  id: number;
  title: string;
  type: EntryType;
  prizes: string;
  frequency: "Enter Daily" | "Enter Once" | "Enter Weekly" | "Enter Monthly";
  ends: string; // YYYY-MM-DD
  url: string;
  hot?: boolean;
  added: string; // YYYY-MM-DD — NEW badge shows when added within the last 3 days
}

// Listings verified November 30, 2026. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
const SWEEPSTAKES: Listing[] = [
// Listings verified November 30, 2026. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
  // ---- Instant Win Games ----

  {
    id: 125,
    title: "Smirnoff “Assemble Your Night” Instant Win Game",
    type: "instant",
    prizes: "1,810 Winners: 1,800 × $20 Fandango Promo Codes for Marvel Studios’ Avengers: Doomsday + 10 Avengers Cocktail Kits ($90 Each; Total ARV $36,900); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2027-01-31",
    url: "https://www.spiritspromos.com/smirnoff/assemble-your-night-sweeps/en/IH6807/submission/form",
    hot: true,
    added: "2026-10-14",
  },

  {
    id: 126,
    title: "Crown Royal “Holiday Shopper” Instant Win Game",
    type: "instant",
    prizes: "2,000 Winners: $25 Venmo Credit Each (Total ARV $50,000); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://www.spiritspromos.com/portfolio/holiday-sweeps",
    hot: true,
    added: "2026-10-14",
  },

  {
    id: 143,
    title: "Heineken “Formula 1 Lap 2” Instant Win Game",
    type: "instant",
    prizes: "117 Winners: Grand Trip for 3 to the 2027 Formula 1 Miami Grand Prix — Airfare, 3-Night Hotel, 3 Tickets (ARV $6,000) + 2 Regional Race-Ticket Winners, 8 Race Jackets + 100 × F1 Hats ($20 Each); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.heineken.com/us/en/promos/formula1",
    hot: true,
    added: "2026-10-15",
  },

  {
    id: 145,
    title: "Keystone Light “Hunt” Instant Win Game",
    type: "instant",
    prizes: "516 Winners: Grand Keystone Light x Big Buck Hunter Arcade Game (ARV $12,000) + 15 Realtree Gear Packages (ARV $205), 100 Realtree Hat + T-Shirt Sets (ARV $44) + 400 Realtree Hats (ARV $18); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.keystonelight.com/hunt",
    hot: true,
    added: "2026-10-15",
  },

  {
    id: 161,
    title: "Pine-Sol “Clean Sweep” Instant Win Game",
    type: "instant",
    prizes: "208 Winners: Mop and Move Slippers, Pine-Sol Blanket, Pine-Sol Sponge + Pine-Sol 20 oz Scent (ARV $80.98 Each); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-09-02",
    url: "https://www.pinesol.com",
    added: "2026-10-16",
  },

  {
    id: 169,
    title: "White Claw “Holiday On Us” Instant Win Game",
    type: "instant",
    prizes: "190 Instant Winners: 100 × $250, 80 × $500, 10 × $1,000 Cash via PayPal/Venmo (Total ARV $75,000); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://www.whiteclaw.com/sweepstakes/wcholidayonus",
    hot: true,
    added: "2026-10-17",
  },




  {
    id: 173,
    title: "Tecate “Liga MX” Instant Win",
    type: "instant",
    prizes: "20 Instant Winners: $100 Fanatics.com E-Gift Card Each (Total ARV $2,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.tecatebeerusa.com/ligamx",
    added: "2026-10-17",
  },







  {
    id: 204,
    title: "Bud Light “College Game Day” Instant Win Game",
    type: "instant",
    prizes: "2,000 Winners: (1,000) $100 Fanatics.com Gift Codes; (500) Bud Light Vintage Hats ($15 Each); (500) Bud Light Vintage T-Shirts ($15 Each); US, 21+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.budlight.com/UpgradeYourCollegeGameday",
    added: "2026-10-19",
  },

  {
    id: 216,
    title: "Margaritaville Vacation Club “Vacation a Day” Instant Win Game",
    type: "instant",
    prizes: "181 Winners: Grand: Choice of 7-Night Margaritaville at Sea Islander Cruise for 2 + $2,500 Airfare Voucher (ARV up to $5,499) OR 7-Night Resort Stay for 4 + $2,500 Airfare Voucher (ARV up to $8,623) + 180 Daily Prizes: 2-Night Studio-Suite Stays (ARV $973–$1,505 Each); US, 28+",
    frequency: "Enter Daily",
    ends: "2027-01-13",
    url: "https://finsup.margaritavillevacationclub.com/sweepstakes-2026",
    hot: true,
    added: "2026-10-20",
  },


  {
    id: 228,
    title: "NÜTRL “College Football Final” Instant Win + Sweepstakes",
    type: "instant",
    prizes: "19 Total: (1) Grand: $9,000 Prepaid Card (Winner Arranges Own Travel — No Alcohol Awarded) + (18) Instant: Tailgate Packs (Cooler, Hat, Chair, Power Bank, 6 Coolies; ARV $203 Each); 50 US + DC, 21+ (Anheuser-Busch; Mobile-Phone Verification Required)",
    frequency: "Enter Daily",
    ends: "2026-12-04",
    url: "https://airbaton.net/l/nutrlcollegefootballsweeps",
    added: "2026-10-21",
  },

  {
    id: 229,
    title: "Clorox “Catch Holiday 2026” Instant Win + Sweepstakes",
    type: "instant",
    prizes: "102 Winners: (50) Instant: All Purpose Cleaner Spray (ARV $5.52 Each), (50) Instant: 75-ct Scentiva Disinfecting Wipes (ARV $8 Each) + (2) Drawing Prize Packs — ToiletWand Kit, Organizer, Towels, Scrubbers (ARV $137.74 Each; Total ARV $951.48); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-15",
    url: "https://www.clorox.com/lp/clorox-play/",
    added: "2026-10-21",
  },

  {
    id: 230,
    title: "Bud Light × NFL “Upgrade Your Game Day” Instant Win",
    type: "instant",
    prizes: "11,200 Winners: 50 Pairs of NFL Game Tickets ($600 Each), 50 Charcoal Grills ($150), 50 Bud Light NFL 54QT Coolers ($300), 50 Tailgate Sets ($100), 1,000 × $100 Fanatics Gift Cards, 10,000 × 1-Month NFL+ Premium ($14.99; Total ARV $307,400; Limit 1 Prize/Person); US + DC, 21+ (Entry via @budlight Messenger/Instagram Chatbot; Free Web, In-Store QR, or Hashtag Comment Routes)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://budlight.com/UpgradeYourGameday",
    hot: true,
    added: "2026-10-21",
  },

  {
    id: 231,
    title: "LD “Make It Count” Instant Win Game",
    type: "instant",
    prizes: "3,545 Instant Winners: 470 × $100 Amazon E-Gift Cards, 550 × $50, 800 × $25 + 1,725 × 100 LD Instant Win Reward Points (ARV $0.4488 Each; Total ARV ~$95,274); US + DC, 21+ (Age-Verified LD Rewards Account; Excl. MA, MI, VA)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://rewards.ldcigarettes.com",
    added: "2026-10-21",
  },

  {
    id: 232,
    title: "BeatBox “Sip Into the Season” Instant Win Game",
    type: "instant",
    prizes: "(1) Grand: Two 2-Day Ikon Lift Passes (2026–27 Ski Season) + $2,500 Cash Toward Travel (ARV $3,100; Drawn ~Jan 4, 2027) + (175) Bluetooth Speakers ($30), (200) Holiday Scarves ($10), (175) Light-Up Charging Cables ($6; Total ARV $11,400); Legal US, 21+ (Excl. FL, NY)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://web.witcontests.com/beatbox/giveaway/spin/sip-into-the-season-260930",
    added: "2026-10-21",
  },

  {
    id: 233,
    title: "PERFECT Sports “Masters of the Universe Power Giveaway” Instant Win Prize Wheel",
    type: "instant",
    prizes: "(4) Grand: He-Man Power Sword + 1-Year Supply of PERFECT Sports Products + $2,500 Cash (ARV $4,680 Each) + Up to (320) Weekly Instant-Wheel Prizes (ARV $98.50 Each; $31,520 Instant Pool); Contiguous US + DC or Canada, 18+ (No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2026-12-07",
    url: "https://perfectsports.com/motu",
    added: "2026-10-21",
  },








  {
    id: 260,
    title: "Natural Light \u201cGreat Prizes\u201d Instant Win Game",
    type: "instant",
    prizes: "60 Instant Winners Across 12 Entry Periods: Natty Merch Incl. LED Signs, Coolers, Dartboards, Boat Shoes, Garden Gnomes & Recliner Chairs (ARV $30\u2013$407 Each); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.naturallight.com/GreatPrizes",
    added: "2026-10-23",
  },

  {
    id: 261,
    title: "76 / Phillips 66 / Conoco \u201cFeedback Giveaway\u201d Instant Win Game",
    type: "instant",
    prizes: "100 Instant Winners: $10 Gas Gift Cards Each + 3 Monthly $100 Gift Card Drawings (Total ARV $1,300); US, Licensed Drivers of Majority Age (Entry via Customer Survey or Free Mail-in AMOE; Limit 1 Play/Day, 15 Total)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://76feedback.com",
    added: "2026-10-23",
  },

  {
    id: 273,
    title: "Jameson Irish Whiskey \u201cFirst Round on Us\u201d Instant Win Game",
    type: "instant",
    prizes: "5,000 Instant Winners: $20 via PayPal or Venmo Toward Your Next Round of Jameson (Total ARV $100,000); 21+, Legal Residents of AZ, HI, IN, KY, LA, ME, MD, MA, MS, NH, NC, OR, PA, TN, TX, UT, VA Only",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.jamesonwhiskey.com/en-us/first-round-on-jameson-sweeps",
    hot: true,
    added: "2026-10-24",
  },







  {
    id: 286,
    title: "Skrewball Peanut Butter Whiskey \u201cCollege Tailgate Tour\u201d Instant Win Game",
    type: "instant",
    prizes: "Grand: Las Vegas Trip for 2 \u2014 Airfare, 2 Hotel Nights, Event Tickets or $3,000 Ticket Gift Card (ARV $6,000; Travel Jan 24\u201326, 2027) + 20 Instant-Win Skrewball Hats ($15 Each; Total ARV $6,300); 50 US + DC, 21+ (Valid Photo ID)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://www.skrewballwhiskey.com/en/collegetailgatetour",
    added: "2026-10-25",
  },


  {
    id: 297,
    title: "Miller Lite \u201cFootball 2026\u201d Instant Win Game",
    type: "instant",
    prizes: "1,001 Winners: (1,000) $25 Venmo Payments (ARV $25 Each) + National Grand: Trip for 2 to a 2027/28 Regular-Season NFL Game \u2014 Round-Trip Airfare, 2 Hotel Nights, 2 Game Tickets + $250 Spending Money (ARV $3,067); 21+, US (National Entry Excl. ME; Keyword Prizes State-Specific)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.millerlite.com/football",
    hot: true,
    added: "2026-10-26",
  },

  {
    id: 298,
    title: "Miller High Life \u201cHunt\u201d Instant Win Game",
    type: "instant",
    prizes: "500 Winners: (200) 12-Month onX Hunt Premium Memberships (ARV $100 Each) + (100) Baseball Caps (ARV $18 Each) + (100) Winter Hats (ARV $18 Each) + (100) Decks of Cards (ARV $5 Each; Total ARV $24,100); MN, ND, WI Only, 21+ (Limit 1 Prize Per Household)",
    frequency: "Enter Daily",
    ends: "2026-12-06",
    url: "https://mc.beveragepromo.com/263026",
    added: "2026-10-26",
  },

  {
    id: 312,
    title: "Dos Equis \u201cMost Interesting Man\u201d Instant Win Game",
    type: "instant",
    prizes: "300 Winners: Most Interesting Man Merchandise Kit Each (Total Prize Pool $4,500); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.dosequis.com/mostinterestingsweeps",
    added: "2026-10-27",
  },

  {
    id: 334,
    title: "Ezra Brooks \u201c90 Prizes for 90 Proof\u201d Instant Win Sweepstakes",
    type: "instant",
    prizes: "90 Prizes: (30) Grills, (59) Outdoor Heaters + (1) Grand Prize (Total ARV $21,000; No Alcohol Awarded); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://airbaton.net/l/ezrabrooks90",
    added: "2026-10-29",
  },

  {
    id: 343,
    title: "Club Wyndham \u201cWander Your Way\u201d Instant Win Game",
    type: "instant",
    prizes: "1,500 Instant Winners: $10 Travel Credit Each (250 Per Monthly Period) + 6 Monthly Prizes: Wyndham Rewards Points + Travel Credit (ARV $975\u2013$31,200 Each) + Grand: 7-Night Stay at Wyndham Grand Crete Mirabello Bay, Wyndham Grand Athens, or Zeus Eleva Ajul + $2,000 Airfare Voucher (ARV $2,658\u2013$4,688; Total ARV $81,113); 50 US + DC, 28+",
    frequency: "Enter Monthly",
    ends: "2027-04-30",
    url: "https://getaways.clubwyndham.com/sweepstakes-2027/instant-win",
    hot: true,
    added: "2026-10-30",
  },

  {
    id: 344,
    title: "Synchrony \u201c$5K in Play\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Grand: $5,000 Check Each + 201 Instant Winners: 70 \u00d7 $100 DoorDash Codes, 61 \u00d7 $100 Fandango Codes, 70 \u00d7 $100 Starbucks Codes (Total ARV $45,100); 50 US + DC + Territories, 18+ (Eligible Synchrony Cardholders Only; Register by Oct 31, 2026; Plays Redeemed Nov 18\u2013Dec 31, 2026)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.5kinplaysweeps.com/",
    added: "2026-10-30",
  },

  {
    id: 345,
    title: "Green Bay Packers \u201cGet in the Game\u201d Instant Win Promotion",
    type: "instant",
    prizes: "42 Instant Winners: 15 Pairs Lambeau Field Classic Stadium Tour Passes (ARV $46/Pair), 15 Pairs Packers Hall of Fame Tour Passes (ARV $40/Pair), 12 \u00d7 $25 Packers Pro Shop Gift Cards + 12 Monthly Drawing Grand Prizes: 1-Night Oneida Casino Hotel Stay + $50 Free Play + $25 Dining Credit (ARV $325 Each; Total ARV $5,490); 50 US (Excl. NY, NJ, FL), 21+",
    frequency: "Enter Once",
    ends: "2027-01-29",
    url: "https://web.witcontests.com/packers/giveaway/slots/get-in-the-game-261001",
    added: "2026-10-30",
  },

  {
    id: 346,
    title: "CrunchLabs \u201cBuild Box Platinum Ticket\u201d Instant Win Game",
    type: "instant",
    prizes: "12 Grand Prizes (1 Per Month): 3-Day/2-Night Trip for Winner + 3 Guests to CrunchLabs in Sunnyvale, CA with Mark Rober \u2014 Round-Trip Coach Airfare for 4, Hotel + Ground Transport (ARV ~$4,500 Each); 50 US + DC, 18+ (Free Mail-in Game-Piece Requests Available)",
    frequency: "Enter Monthly",
    ends: "2027-05-31",
    url: "https://www.crunchlabs.com/pages/sweepstakes",
    added: "2026-10-30",
  },



  {
    id: 365,
    title: "Deschutes Brewery \u201cTry One on Us\u201d Instant Win Promotion",
    type: "instant",
    prizes: "Up to 240 Winners: $8 via PayPal or Venmo Each (Total ARV $1,920); 21+ (AL, AR, AZ, HI, IN, KY, LA, MO, NC, OR, PA, TN, TX, UT, VA, WV Only; Valid Government Photo ID; PayPal/Venmo Account Required)",
    frequency: "Enter Daily",
    ends: "2027-04-30",
    url: "https://iframe-mdm.deschutesbrewery.com/dbfboffer/",
    added: "2026-11-01",
  },

  {
    id: 366,
    title: "Dos Equis \u201cSummer Fuerza Regida\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "3 Grand: Trip for 2 to a Fuerza Regida Concert \u2014 Airfare, 2 Hotel Nights, Tickets (ARV $3,000 Each) + 35 Instant: 5 Autographed Guitars ($250 Each), 10 Autographed Vinyl Albums ($20 Each), 20 Sonos Roam 2 Speakers ($150 Each; Total ARV $13,450); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.dosequis.com/en-us/xx-sweepstakes/fuerzaregida2026/",
    added: "2026-11-01",
  },

  {
    id: 367,
    title: "SaverLife \u201cScratch and Save\u201d 2026 Instant Win Game",
    type: "instant",
    prizes: "14,352 Instant Winners: $5 Payment Each via PayPal/ACH/Venmo (Total ARV $71,760); 50 US + DC, 18+ (Free SaverLife Membership; Up to 3 Game Plays/Week; Limit 1 Prize/Person)",
    frequency: "Enter Weekly",
    ends: "2027-01-05",
    url: "https://app.saverlife.org/scratchandsaveamoe20",
    added: "2026-11-01",
  },

  {
    id: 380,
    title: "Miller Lite “Holiday 2026” Instant Win Game",
    type: "instant",
    prizes: "870 Prizes: 600 Instant-Win Apparel Prizes — 100 Quarter-Zips (ARV $46 Each), 100 Crewneck Sweaters (ARV $33 Each), 400 Beanies (ARV $7.50 Each) + National Drawing 50 × $500 Venmo Payments + Keyword Drawings 12 × $500 Venmo, 54 Team Quarter-Zips (ARV $55 Each), 70 Crewneck Sweaters (ARV $33 Each), 84 Team Beanies (ARV $18 Each) (Total ARV $48,692); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.millerlite.com/holiday",
    added: "2026-11-03",
  },

  {
    id: 381,
    title: "Coca-Cola \u201c2026 Holiday\u201d Instant Win Game",
    type: "instant",
    prizes: "82,094 Prizes: Grand: 5-Day/4-Night Fairbanks, Alaska Trip for 2 (ARV $4,650) + Instant: 7 \u00d7 $100 Coke Store Prepaid Cards, 75 \u00d7 $25 Coke Store Prepaid Cards, 1,840 \u00d7 $20 Disney Store Gift Cards, 10,000 AMC Black Ticket Pairs ($21 Each), 70,000 \u00d7 20 oz Coke Digital Coupons + Merch (Total Instant Pool 80,000+); 50 US + DC, 18+ (Free Coca-Cola Account)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.coca-cola.com",
    hot: true,
    added: "2026-11-03",
  },

  {
    id: 390,
    title: "Wonka \u201cGolden Ticket\u201d Instant Win Game",
    type: "instant",
    prizes: "1 Golden Ticket Experience: 4-Day/3-Night Las Vegas Trip for Winner + Up to 3 Guests \u2014 Airfare, 2 Double Rooms, Ground Transport, 4 VIP Netflix House Tickets + $1,000 Check (ARV $9,000) + 1,440 Instant: Wonka Factory Bundle Tote Bags (ARV $55 Each; Total ARV $124,200); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-07-31",
    url: "https://www.wonka.com/us/en/xp/golden-ticket/",
    hot: true,
    added: "2026-11-04",
  },

  {
    id: 391,
    title: "Starbucks \u201cUncap, Scan & Win 2026\u201d Instant Win Game",
    type: "instant",
    prizes: "300,500 Instant Prizes: 50,000 \u00d7 60 Stars, 175,000 \u00d7 25 Stars, 50,000 Handcrafted Beverage Coupons (ARV $10 Each), 25,500 Bakery Coupons (ARV $3.87 Each) + 4 Grand: \u201cStarbucks for a Year\u201d Daily Food/Beverage Credit, 365 Days (ARV $3,935 Each); 50 US + DC, 18+ (Free Starbucks Rewards Membership)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://uncapstars.starbucks.com",
    hot: true,
    added: "2026-11-04",
  },

  {
    id: 392,
    title: "poppi \u201cShirley Vibes\u201d Instant Win Game",
    type: "instant",
    prizes: "135 Winners: 9 \u00d7 $1,000 Digital Gift Cards (One Each Friday) + 126 \u00d7 $100 Digital Gift Cards (Two Per Day; Total ARV $21,600); US + DC, 18+ (19+ AL, NE; Receipt or Product-Photo Upload, or Free Mail-in Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-01",
    url: "https://poppishirleyvibes.com",
    added: "2026-11-04",
  },

  {
    id: 393,
    title: "Frito-Lay \u201cHappy Holi-Lays\u201d Instant Win Game",
    type: "instant",
    prizes: "1,297 Instant Prizes: 439 Glass Chip Bowls ($30), 439 Wood Chip Bowls ($80), 171 Sweaters ($75), 170 Charcuterie Sets ($100), 48 Lay\u2019s \u00d7 Le Creuset Casseroles ($355), 15 Multicookers ($350), 15 Tile Word Game Sets ($226; Total ARV $103,795; Limit 3 Prizes/Person); 50 US + DC, 18+ (19+ AL, NE; Scan Participating Lay\u2019s Bag or Free Daily Code, No Purchase Needed)",
    frequency: "Enter Daily",
    ends: "2026-12-27",
    url: "https://happyholi-lays.com",
    added: "2026-11-04",
  },


  {
    id: 400,
    title: "Respawn \u00d7 Marvel Rivals Gaming Sweepstakes & Instant Win",
    type: "instant",
    prizes: "15,151 Winners: Grand: Razer Blade 16 Gaming Setup \u2014 Laptop, Chair, Mouse, Keyboard, Headset + Controller (ARV $5,249.94) + 60 Weekly Razer Gear Prizes ($160\u2013$400 Each) + 90 Luna Snow Packs ($50 Each) + 15,000 Instant: Marvel Rivals Game Skin (12,000) or Custom Emote (3,000) Digital Codes ($5 Each; Total ARV $99,349.94); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.respawnbyrazer.com/marvelrivals/enter",
    hot: true,
    added: "2026-11-05",
  },

  {
    id: 401,
    title: "Nick the Greek \u201cDemigod Experience\u201d Instant Win Game",
    type: "instant",
    prizes: "44,001 Winners: Grand: Round-Trip Coach Airfare for 2 to Athens, Greece (ARV $5,000) + 44,000 Instant: Food/Discount Prizes \u2014 21,000 \u00d7 $5 Off Entr\u00e9e, 10,000 \u00d7 Side of Fries, 5,000 \u00d7 Spanakopita, 5,000 \u00d7 Baklava, 1,000 \u00d7 Plain Froyo, 1,000 \u00d7 Gyro, 1,000 \u00d7 Bowl (Total ARV $239,200); AZ, CA, KS, MO, NV, TN, TX, UT Only, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://web.witcontests.com/nickthegreek/giveaway/spin/every-hero-needs-a-gyro-260929",
    added: "2026-11-05",
  },





  {
    id: 412,
    title: "Camel \u201cOut There\u201d Giveaway Instant Win Game",
    type: "instant",
    prizes: "1,400 Instant Winners: $25 Digital Choice Prepaid Mastercard Each (Total ARV $35,000); 50 US + DC, 21+ (Tobacco Consumers with Registered Camel.com Account; Excl. MA & MI)",
    frequency: "Enter Daily",
    ends: "2026-12-30",
    url: "https://www.camel.com/secure/promotions/outtheregiveaway.html",
    hot: true,
    added: "2026-11-06",
  },

  {
    id: 413,
    title: "Alpha Prime \u201cPrime Bites Pink Ticket\u201d Instant Win Game",
    type: "instant",
    prizes: "82 Winners: (1) Grand: $10,000 Cash + (1) Apple AirPods Max + (25) Prime Bites for a Year (12 Monthly Boxes Each) + (25) $25 Target Gift Cards + (30) Prime Bites Seasonal Samplers (Total ARV $24,371; Every Valid Ticket Also Wins at Least a Discount/Free-Shipping Code); 50 US + DC, 18+ (Excl. NY, FL, RI)",
    frequency: "Enter Daily",
    ends: "2026-12-02",
    url: "https://primebites.com/pages/pinkticket",
    hot: true,
    added: "2026-11-06",
  },




  {
    id: 427,
    title: "Microsoft Rewards \u201cPrize Drop\u201d Instant Win Game",
    type: "instant",
    prizes: "3,321 Instant Winners: 100 \u00d7 ROG Xbox Ally ($600), 225 \u00d7 Xbox Game Pass 1-Year ($180), 90 \u00d7 Dyson V8 Vacuums ($300), 100 \u00d7 Sonos Era 100 Speakers ($190), 241 \u00d7 AirPods Pro 3 ($250), 105 \u00d7 Oura Ring 5 ($400), 55 \u00d7 Samsung 75\u201d TVs ($800), 45 \u00d7 Galaxy Z Fold 8 ($2,100), 750 \u00d7 $100 + 1,500 \u00d7 $50 MS/Xbox Gift Cards + More (Total Instant-Win ARV $650,000); 50 US + DC + PR, Age of Majority (Free Microsoft Rewards Membership; 1 Chance/Day via Bing Search)",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://aka.ms/win-Promo",
    hot: true,
    added: "2026-11-07",
  },

  {
    id: 428,
    title: "Dos Equis \u201cCollege Football Go For Dos\u201d Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "775 Winners: 525 Instant Prizes \u2014 150 \u00d7 Dos Equis Bibs ($40), 75 \u00d7 Varsity Jackets ($80), 300 \u00d7 T-Shirts ($10) (Instant ARV $15,000) + Up to 250 \u00d7 $200 eGift Cards in Weekly Drawings (Total ARV up to $65,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://dosequis.com/gofordos2026",
    hot: true,
    added: "2026-11-07",
  },


  {
    id: 430,
    title: "Tito\u2019s \u201cDallas Gameday Experience\u201d Instant Win",
    type: "instant",
    prizes: "14 Winners: 13 Instant Merch Packs ($30 Each) + 1 Grand: Dallas Cowboys Gameday Experience for 2 \u2014 Club-Level Tickets, Parking, Sideline Passes (ARV $4,000; No Flights/Hotel); Texas Only, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-15",
    url: "https://titosdallasgameday.com",
    added: "2026-11-07",
  },

  {
    id: 431,
    title: "Cleveland Browns \u201c2026 Digital Scratch-Off\u201d Instant Win",
    type: "instant",
    prizes: "85 Winners: 5 Grand \u2014 2 Club Tickets to a Browns Home Game Each (ARV $1,025 Each) + 80 Instant $40 Fanatics Gift Cards; Ohio Only, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-20",
    url: "https://www.clevelandbrowns.com/scratchoffs",
    added: "2026-11-07",
  },

  {
    id: 444,
    title: "Sudocrem \u201cAnd Win\u201d Instant Win Game",
    type: "instant",
    prizes: "Baby Gear incl. Wonderfold Stroller Wagon ($899.99), Thule Stroller ($499), Baby Brezza Appliances + 130 \u00d7 $25 Amazon Gift Cards + 24 \u00d7 Year\u2019s Supply of Sudocrem (Total ARV $20,009.86); US, 18+",
    frequency: "Enter Once",
    ends: "2027-04-15",
    url: "https://sudocremwin.com",
    added: "2026-11-08",
  },

  {
    id: 445,
    title: "Sprite Squad \u201cObey Your Thirst\u201d Instant Win Game",
    type: "instant",
    prizes: "115,000 Winners: Digital Coupon for a Free 20 oz Sprite (ARV up to $3 Each; Total ARV up to $345,000); 50 US + DC, 13+ (Enter by Texting THIRST to 2653 or via Sprite Squad Sign-Up)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.coca-cola.com/us/en/brands/sprite",
    added: "2026-11-08",
  },

  {
    id: 446,
    title: "Prudential \u201cRock the Championship\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "21 Winners: Grand Prize \u2014 2 Tickets to the College Football Playoff National Championship in Las Vegas + $1,000 Check (ARV $3,200) + 20 \u00d7 Prudential Prize Packs ($200 Each; Total ARV $7,200); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-02",
    url: "https://rockthechampionship.com",
    added: "2026-11-08",
  },


  {
    id: 459,
    title: "Dos Equis \u201cPhoenix Suns\u201d Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "50 Instant Winners: $50 Phoenix Suns Team Shop E-Gift Card Each (Total Instant ARV $2,500) + Grand Drawing: 10 Winners \u00d7 2 Tickets to a Phoenix Suns 2026/27 Regular-Season Home Game (ARV $150 Each; Total ARV $4,000); Arizona Only, 21+",
    frequency: "Enter Daily",
    ends: "2027-04-11",
    url: "https://DosEquis.com/phoenixsuns",
    added: "2026-11-09",
  },

  {
    id: 460,
    title: "Heineken \u201cHoliday\u201d Promotion Instant Win + Sweepstakes",
    type: "instant",
    prizes: "306 Grand: Heineken \u00d7 Victrola Journey Suitcase Record Player + Carrying Case (ARV $75 Each) + 100 Instant: $35 Victrola Gift Cards + Up to 20,000 Instant: TouchTunes Codes for 2 Jukebox Credits (ARV $1 Each; Total ARV $46,450); US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.heineken.com/us/en/promos/holiday",
    added: "2026-11-09",
  },

  {
    id: 461,
    title: "L.O.L. Surprise Music Festival Sweepstakes & Instant Win",
    type: "instant",
    prizes: "5 Grand: Concert Trip for 4 (ARV $25,000 Each) + 2 VIP Birthday Experiences for up to 10 (ARV $20,000 Each) + ~522,450 Instant: $100/$20/$10 MGA Shop Vouchers, Big Surprise Party Sets, Plush Toys + More (Total ARV $956,250); 50 US + DC, 18+ (Enter by Game-Piece Code from Marked Product or Free Mail-In; Up to 100 Entries)",
    frequency: "Enter Daily",
    ends: "2027-06-30",
    url: "https://lolsurprisemusicfestival.turnkeysweeps.com",
    hot: true,
    added: "2026-11-09",
  },

  {
    id: 474,
    title: "ampm “Scratch” Instant Win Game",
    type: "instant",
    prizes: "205,000 Winners: 100,000 × Free 12 oz Hot Coffee ($1.69), 60,000 × Free Medium Fountain Drink ($1.29), 30,000 × Free Medium Freeze ($0.89), 10,000 × Free 3-Pack Cookies ($1.49), 5,000 × Free Rib Sandwich ($3.49) (Total ARV ~$305,450); AZ, CA, NV Only, 18+ (Free ampm App Account; Free Mail-in AMOE, 10 Scratchers/Day)",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.ampm.com/",
    added: "2026-11-10",
  },




  {
    id: 478,
    title: "Kellogg’s Rice Krispies Treats × Solo Stove Giveaway",
    type: "instant",
    prizes: "110 Winners: (10) Grand: Solo Stove Summit 24 Smokeless Fire Pit + Roasting Sticks + 2 × 40-ct Rice Krispies Treats (ARV $702.96 Each) + (100) Second: Solo Stove Mesa Tabletop Fire Pit + Accessory Kit + 2 × 40-ct Rice Krispies Treats (ARV $212.96 Each; Total ARV $28,325.60); 50 US + DC, 18+ (Winning Wrapper in Specially-Marked 40-ct Boxes or Free Mail-in Game Piece)",
    frequency: "Enter Once",
    ends: "2027-03-01",
    url: "https://www.kellanovaus.com/us/en/kelloggs-rkt-solo-stove-giveaway.html",
    added: "2026-11-10",
  },

  {
    id: 479,
    title: "Steamy Kitchen “$25 Walmart Gift Card Kitchen Treats” Instant Win Game",
    type: "instant",
    prizes: "4 Winners: $25 Walmart Gift Cards Each (Total ARV $100); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2026-12-11",
    url: "https://steamykitchen.com/255689-25-walmart-gift-card-kitchen-treats-instant-win.html",
    added: "2026-11-10",
  },

  
  {
    id: 493,
    title: "Steamy Kitchen “Grocery $20 Cash” Instant Win Game",
    type: "instant",
    prizes: "4 Winners: $20 Cash Each (Total ARV $80); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2026-12-04",
    url: "https://steamykitchen.com/255668-grocery-20-cash-instant-win.html",
    added: "2026-11-11",
  },

  {
    id: 494,
    title: "Steamy Kitchen “23 Years of Recipes, Rewards & Wins” Instant Win Game",
    type: "instant",
    prizes: "4 Winners: $25 PayPal Cash Each (Total ARV $100); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2026-12-18",
    url: "https://steamykitchen.com/255709-23-years-of-recipes-rewards-wins-instant-wins.html",
    added: "2026-11-11",
  },

  {
    id: 495,
    title: "Steamy Kitchen “$10 Amazon Gift Card Everyday Treats” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 Amazon Gift Cards Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://steamykitchen.com/255727-10-amazon-gift-card-everyday-treats-instant-win-4.html",
    added: "2026-11-11",
  },

  {
    id: 509,
    title: "Steamy Kitchen “Cooking Essentials $10 Amazon Gift Card” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 Amazon Gift Cards Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-01",
    url: "https://steamykitchen.com/255748-cooking-essentials-10-amazon-gift-card-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 510,
    title: "Steamy Kitchen “$10 Foodie Treat PayPal” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://steamykitchen.com/255767-10-foodie-treat-paypal-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 511,
    title: "Steamy Kitchen “$10 PayPal Snack Time Surprise” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://steamykitchen.com/255786-10-paypal-snack-time-surprise-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 512,
    title: "Steamy Kitchen “$10 Amazon Cozy Autumn Gatherings” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 Amazon Gift Cards Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://steamykitchen.com/255812-10-amazon-cozy-autumn-gatherings-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 524,
    title: "Steamy Kitchen “$10 PayPal Favorite Foods, On Us” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-06",
    url: "https://steamykitchen.com/255876-10-paypal-favorite-foods-on-us-instant-win.html",
    added: "2026-11-13",
  },

  {
    id: 525,
    title: "Steamy Kitchen “$10 PayPal Weeknight Dinner” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-30",
    url: "https://steamykitchen.com/255835-10-paypal-weeknight-dinner-instant-win.html",
    added: "2026-11-13",
  },




  {
    id: 552,
    title: "ECS Tuning & Turner Motorsport \u201cHoliday 2026\u201d Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "225 Instant Winners: $20 Store Credit Each ($4,500) + Sweepstakes: $10,000 Store Credit (or $5,000 Cash), $2,500 Credit, $1,000 Credit (Total ARV $18,000); 50 US + DC + Canada (Excl. Quebec), Age of Majority (Licensed Drivers; 19+ AL/NE, 21+ MS)",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://spintowin.ecstuning.com",
    hot: true,
    added: "2026-11-15",
  },




  {
    id: 564,
    title: "Kick \u201cSunset Reward Case\u201d GTA VI Giveaway",
    type: "instant",
    prizes: "10,000 Winners: Grand Theft Auto VI Ultimate Edition Game Code Each for PS5 or Xbox Series X|S (ARV $99.99 Each; Total ARV ~$999,900; Codes Issued On/After Nov 19, 2026 Launch; Winning Not Guaranteed); 18+ Worldwide (PS5 Codes Regional \u2014 62 Territories Incl. US; Xbox Codes Global; Free Kick Account; Watch 3 Hours/Day to Unlock 1 Case/Day)",
    frequency: "Enter Daily",
    ends: "2026-12-07",
    url: "https://kick.com",
    hot: true,
    added: "2026-11-16",
  },



    {
    id: 595,
    title: "Hidden Valley Ranch “Holiday Dinner” Instant Win Game",
    type: "instant",
    prizes: "40 Winners: $500 Tango Digital Reward Each, Redeemable for a Grocery Retailer Gift Card (Total ARV $20,000); 50 US + DC, 18+ (1 Play/Day; 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-23",
    url: "https://www.hiddenvalley.com/holiday-dinner-game/",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 596,
    title: "Kinder Joy “Find the Golden Toy” Instant Win Game",
    type: "instant",
    prizes: "416 Winners: Grand: 4-Day/3-Night NYC Trip for 4 — Harry Potter and the Cursed Child Tickets + $1,000 Check + $500 Harry Potter Shop Gift Card (ARV $10,000) + 415 Instant-Win Harry Potter Prizes: Gift Trunks, Duffle Bags, Wands, Pin Sets, Mugs, Plush Sets, Hogwarts Express Tickets (Total ARV $20,675); 50 US + DC, 18+ (Code from Specially Marked Kinder Joy or Free Mail-in AMOE Code; 1 Entry per Code/Day)",
    frequency: "Enter Daily",
    ends: "2027-04-30",
    url: "https://kindersweeps.com",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 627,
    title: "RECOVER 180 \u201cHydrate Your Game\u201d Instant Win Promotion",
    type: "instant",
    prizes: "137 Instant Prizes: (15) RECOVER 180 Bundles (ARV $60.98 Each), (20) Cases of RECOVER 180 (ARV $29.99 Each) + (100) 20%-Off Discount Codes + Grand Drawing: (2) $1,000 StubHub Gift Cards + $250 Travel Gift Cards + Custom Athlete Videos + Autographed Jerseys + Mini Fridges + Year Supply of RECOVER 180 (ARV $2,090 Each; Total ARV $5,694.50); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://drinkrecover.com/pages/hydrateyourgame",
    added: "2026-11-20",
  },

  {
    id: 634,
    title: "Save Snow Day \u201cDouble Play\u201d Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "441 Winners: (40) $25, (100) $20, (300) $10 Rewards Choice Codes (Instant ARV $6,000) + Grand: $1,000 Rewards Choice Code (Total ARV $7,000); US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-19",
    url: "https://win.save.com/",
    added: "2026-11-21",
  },

  {
    id: 635,
    title: "GetSteez Art Gallery \u201cSANKOFA\u201d Holiday Giveaway",
    type: "instant",
    prizes: "10 Winners: Signed Copy of the SANKOFA Art Book by Jeffrey Okyere-Agyei ($95 Each; Total ARV $950); 50 US + DC, 18+ (Entry via Instant-Win Pop-Up on Gallery Homepage)",
    frequency: "Enter Daily",
    ends: "2026-12-15",
    url: "https://getsteezartgallery.com/",
    added: "2026-11-21",
  },




  {
    id: 651,
    title: "Texas A&M x PenFed Scratch and Win Instant Win Game",
    type: "instant",
    prizes: "3 Winners: (1) $5,000 Visa Gift Card Grand Prize (Drawing Dec 2) + (1) Signed Texas A&M Jersey ($250) and (1) Signed Football ($150) Awarded Instantly Upon Entry (Total ARV $5,400); Texas Residents Only, 18+ (Limit 1 Entry/Person)",
    frequency: "Enter Once",
    ends: "2026-12-02",
    url: "https://web.witcontests.com/tamu-aggies/giveaway/scratchnwin/texas-aandm-scratch-and-win-26111",
    hot: true,
    added: "2026-11-23",
  },

  {
    id: 652,
    title: "Steamy Kitchen “$10 PayPal Family Feast” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-20",
    url: "https://steamykitchen.com/255930-10-paypal-family-feast-instant-win.html",
    added: "2026-11-23",
  },

  {
    id: 653,
    title: "Steamy Kitchen “$10 PayPal Lunch Time for the Family” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-13",
    url: "https://steamykitchen.com/255907-10-paypal-lunch-time-for-the-family-instant-win.html",
    added: "2026-11-23",
  },

  {
    id: 661,
    title: "Jameson Black Barrel “Holiday” Instant Win Game",
    type: "instant",
    prizes: "20 Winners: Jameson Old Fashioned Cocktail Kit Each — Gold J Picks, Luxardo Cherries, Rocks Glasses, Mixing Beaker/Spoon, Jigger, Cherry Spoon, Recipe Card (ARV $95 Each; Total ARV $1,900; No Alcohol Included); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-11",
    url: "https://www.jamesonwhiskey.com/en-us/blackbarrelholiday",
    added: "2026-11-24",
  },

  {
    id: 662,
    title: "Philadelphia Flyers “Santa Sack” Scratch Off Instant Win",
    type: "instant",
    prizes: "1 Winner: Santa Sack Package — 2 Tickets to a 2026–27 Philadelphia Flyers Home Game + Autographed Puck + $25 Food & Beverage Voucher (Total ARV $250); PA, NJ, DE Only, 18+",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://web.witcontests.com/flyers/giveaway/scratchnwin/santa-sacks-scratch-off-2511",
    added: "2026-11-24",
  },

  {
    id: 663,
    title: "AARP Rewards $100 Amazon.com eGift Card Super Instant Win",
    type: "instant",
    prizes: "15 Winners: $100 Amazon.com eGift Cards Each (Total ARV $1,500); 50 US + DC, 18+ (Free AARP Rewards Enrollment — No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-24",
  },

  {
    id: 669,
    title: "Buffalo Sabres “Senecas Casino Corner” Instant Win",
    type: "instant",
    prizes: "8 Winners: (1) $100 Seneca Resorts & Casinos Gift Card + (1) Sabres Home Jersey + (1) Sabres Alternate (Black & Red) Jersey + (5) Signed Pucks (Total ARV $585); 50 US + DC + Canada (Excl. QC), 18+ (Canadian Winners Must Answer a Skill-Testing Question)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://web.witcontests.com/sabres/giveaway/slots/senecas-casino-corner-nov-2026",
    added: "2026-11-25",
  },
  {
    id: 670,
    title: "AARP Rewards LongHorn Steakhouse eGift Card Instant Win Game",
    type: "instant",
    prizes: "200 Winners: $10 LongHorn Steakhouse eGift Cards Each (Total ARV $2,000); 50 US + DC, 18+ (Free AARP Rewards Enrollment — No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-01",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-25",
  },
  {
    id: 671,
    title: "Cyprus Villa Retreats “Off-Season Week in a Paphos Villa” Spin-to-Win",
    type: "instant",
    prizes: "3 Winners: Free 7-Night Off-Season Week in a Paphos Villa — (1) Gold, (1) Platinum, (1) Titanium (Sponsor’s Choice by Availability; Stay Dates Nov 1, 2026–Mar 14, 2027, Excl. Dec 17, 2026–Jan 9, 2027; No Cash Alternative); Other Spins Reveal Booking-Only Discount Offers (No Cash Value); 18+, Worldwide (Email-Offers Opt-in Required to Spin)",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.cyprus-villa-retreats.com/spin-to-win",
    added: "2026-11-25",
  },

  {
    id: 679,
    title: "19 Crimes “Holiday Heist” Instant Win Promotion",
    type: "instant",
    prizes: "20 Winners: $200 Visa Virtual Rewards Cards Each (Total ARV $4,000); 50 US + DC, 21+ (Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.sweeppromo.com/fbsweeps/sweeps/19CrimesHolidayHeistInstantWinPromotion",
    added: "2026-11-26",
  },

  {
    id: 687,
    title: "Michaels “Countdown to Craftsmas” Instant Win Game",
    type: "instant",
    prizes: "1,237 Winners: 1,236 × $100 Michaels Gift Cards + 1 × $10,000 Cash Prize (Total ARV $133,600); 50 US + DC, 18+ (In-Store Only — Free Game Piece at Participating Stores, Limit 1 Per Person; Open the Black Friday Door to Reveal a Win)",
    frequency: "Enter Once",
    ends: "2026-12-24",
    url: "https://www.michaels.com/lp/holiday-challenge-terms-conditions",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 688,
    title: "AARP Rewards Staples eGift Card Instant Win Game",
    type: "instant",
    prizes: "200 Winners: $10 Staples eGift Cards Each (Total ARV $2,000); 50 US + DC, 18+ (Free AARP Rewards Enrollment — No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-03",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-27",
  },
  {
    id: 689,
    title: "AARP Rewards Outback Steakhouse eGift Card Instant Win Game",
    type: "instant",
    prizes: "200 Winners: $10 Outback Steakhouse eGift Cards Each (Total ARV $2,000); 50 US + DC, 18+ (Free AARP Rewards Enrollment — No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-02",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-27",
  },

  {
    id: 698,
    title: "AARP Rewards CVS Pharmacy eGift Card Instant Win Game",
    type: "instant",
    prizes: "200 Winners: $10 CVS Pharmacy eGift Cards Each (Total ARV $2,000); 50 US + DC, 18+ (Free AARP Rewards Enrollment \u2014 No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-04",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-28",
  },
  {
    id: 699,
    title: "Steamy Kitchen \u201c$10 PayPal Season of Thanks\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-26",
    url: "https://steamykitchen.com/255978-10-paypal-season-of-thanks-instant-win.html",
    added: "2026-11-28",
  },
  {
    id: 700,
    title: "Bud Light x UFC Sweepstakes Instant Win",
    type: "instant",
    prizes: "4,501 Winners: 4,500 \u00d7 $5 Venmo Credits + 1 \u00d7 $1,000 Pre-Paid Card Grand Prize (Total ARV $23,500); AR, LA, NM, OK, TX Only, 21+ (Upload a Photo of a Bud Light Logo + a Food Item; No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.budlighthotfoods.com",
    added: "2026-11-28",
  },

  {
    id: 716,
    title: "AARP Rewards Panera Bread eGift Card Instant Win Game",
    type: "instant",
    prizes: "200 Winners: $10 Panera Bread eGift Cards Each (Total ARV $2,000); 50 US + DC, 18+ (Free AARP Rewards Enrollment — No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-06",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-30",
  },
  {
    id: 717,
    title: "AARP Rewards Burlington eGift Card Instant Win Game",
    type: "instant",
    prizes: "200 Winners: $10 Burlington eGift Cards Each (Total ARV $2,000); 50 US + DC, 18+ (Free AARP Rewards Enrollment — No Paid Membership; Free No-Points Entry Form; Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-05",
    url: "https://sweeps.aarp.org/",
    added: "2026-11-30",
  },
  {
    id: 718,
    title: "Sudocrem \u201cScan & Win\u201d Canada Instant Win Game",
    type: "instant",
    prizes: "248 Instant Winners: 100 \u00d7 $25 Amazon.ca Gift Cards, 100 \u00d7 Sudocrem Kits (ARV $63 CAD Each), 24 \u00d7 $100 Aleva Naturals Gift Cards + 24 \u00d7 $100 Manatomy Gift Cards (Instant ARV CAD $13,600; Total Campaign ARV CAD $25,192.68 incl. 88 Drawing Prizes); Canada Only, Age of Majority (Free Account; Plays Earned via Receipt Upload, Max 5/Day, or Free Mail-in; Skill-Testing Question Required)",
    frequency: "Enter Daily",
    ends: "2027-09-30",
    url: "https://www.sudocremscanandwin.ca/",
    added: "2026-11-30",
  },

// ---- Sweepstakes ----

  {
    id: 105,
    title: "Ford “Tailgate” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Ford F-150 Lariat w/ PowerBoost Hybrid V6 (MSRP $71,355; Optional NFL Team Wrap ARV $10,000) + 2 First Prizes: Trips for 2 (Dallas Cowboys Game Trip ARV up to $5,000; Detroit Lions Munich Game Trip); 50 US + DC, 18+ with Valid US Driver’s License",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://cowboysfordtailgate.com/login",
    hot: true,
    added: "2026-10-12",
  },

  {
    id: 109,
    title: "Discover Puerto Rico “Hunt for Love Trip of a Lifetime” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Night Puerto Rico Getaway for 2 — Roundtrip Airfare, 1-Bedroom Oceanfront Suite at La Concha Resort, Daily Breakfast + Dinner for 2, Toro Verde Adventure Park + 2 × $100 Dining Certificates (ARV $4,900); 50 US, 18+ (Excl. PR & Territories)",
    frequency: "Enter Once",
    ends: "2027-01-25",
    url: "https://discoverpuertorico.com/hunt-for-love",
    added: "2026-10-12",
  },

  {
    id: 112,
    title: "BHG $25K Fall Sweepstakes",
    type: "sweepstakes",
    prizes: "$25,000 Check (ARV $25,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.bhg.com/25kFall26",
    hot: true,
    added: "2026-10-13",
  },

  {
    id: 118,
    title: "Disney + ESPN “We’re Going to the Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4 Tickets to Super Bowl LXI (Feb 14, 2027) + 3-Night Disneyland Resort Stay + 3-Day Park Hoppers for Winner & up to 3 Guests (ARV $12,097); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.espn.com/SBLXI",
    added: "2026-10-13",
  },

  {
    id: 132,
    title: "Work Sharp “Win Andy’s Truck” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Used 2020 Pickup Truck + $10,000 Cash + Outdoor Gear Package (Exo Pack, Vortex Binoculars, Tactacam, Gift Cards, Coolers; ARV $58,715) + 14 Weekly Prize Packages; 50 US, 18+",
    frequency: "Enter Weekly",
    ends: "2027-01-31",
    url: "https://worksharptools.com/pages/sweepstakes",
    hot: true,
    added: "2026-10-14",
  },

  {
    id: 134,
    title: "Professional Fighters League “Road to Dubai” Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Grand Prizes: 5-Day/4-Night Trip for 2 to a PFL Event in Dubai (Q1 2027) — Airfare, Hotel, 2 Coca-Cola Arena Tickets + $1,000 Spending Money (ARV $7,500 Each); 50 US + DC, Age of Majority",
    frequency: "Enter Monthly",
    ends: "2026-12-21",
    url: "https://pflmma.com/roadtodubai",
    hot: true,
    added: "2026-10-14",
  },

  {
    id: 149,
    title: "Ecco Domani Italian Getaway Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to Italy — Winner’s Choice of Florence, Milan, Rome, or Venice: Round-Trip Airfare, Ground Transfers, 5-Night Hotel Stay (ARV $10,000); 50 US + DC (Excl. UT), 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.eccodomani.com/italy-sweepstakes.html",
    hot: true,
    added: "2026-10-15",
  },

  {
    id: 162,
    title: "NRA “Win This Truck” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Winner’s Choice of 2026 Dodge Ram 1500 Laramie, 2026 Ford F-150 Lariat, or 2026 Chevy Silverado 2500 (VRV $70,000 or $70,000 Cash) + Choice of Adventure Prize (VRV $15,000 or $15,000 Cash) + $25,000 Cash (Total VRV $110,000) + 10 × $1,000 Fast Entry Prizes; 50 US, 21+ (Void in MN, MT, WA)",
    frequency: "Enter Daily",
    ends: "2027-01-30",
    url: "https://trucksweepstakes.nra.org/Enter",
    hot: true,
    added: "2026-10-16",
  },



  {
    id: 178,
    title: "Big Sipz “$16K” Giveaway",
    type: "sweepstakes",
    prizes: "12 Monthly Grand Prizes: $16,000 Check Each (Total ARV $192,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://bigsipz16k.com",
    hot: true,
    added: "2026-10-17",
  },

  {
    id: 180,
    title: "Barefoot Wine “NFL” Sweepstakes",
    type: "sweepstakes",
    prizes: "181 Winners: Grand Trip for 2 to Super Bowl LXI in Inglewood, CA — Airfare, Hotel, Transfers, 2 Game Tickets (ARV $10,000) + 180 × $250 NFLShop.com E-Gift Cards Across 17 Entry Periods (Total ARV $55,000); US (Excl. UT) + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://www.barefootwine.com/nfl.html",
    added: "2026-10-17",
  },

  {
    id: 181,
    title: "Snickers “NFL Halftime” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night Trip for 2 to Super Bowl LXI in Los Angeles — Airfare, 2 Hotel Nights, 2 Game Tickets, $200 Rideshare Credit + $600 Check (ARV $5,325); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.snickers.com/halftime",
    added: "2026-10-17",
  },

  {
    id: 183,
    title: "Arm & Hammer “LEGOLAND” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 4 to Winner’s Choice of US LEGOLAND Park — Airfare, 2 Hotel Nights, Park Admission for 4, Ground Transport (ARV $5,000) + BOGO Ticket Offer for All Entrants; 50 US + DC, 18+ (Receipt Upload or Free Email AMOE)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://ahxlegoland.com/",
    added: "2026-10-17",
  },

  {
    id: 205,
    title: "Drake Waterfowl “Drake x Simmons Sporting Goods” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Can-Am Outlander 500 DPS ATV Fully Loaded — 2,500 lb. Winch, Heavy-Duty Bumpers, A-Arm Guards, LinQ Gear Grips, Rear Luggage Rack, Snorkel Kit, LED Light Kit, 26″ Trail King Tires (ARV $14,000+); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-20",
    url: "https://www.drakewaterfowl.com/pages/drake-x-simmons-sporting-goods-giveaway",
    added: "2026-10-19",
  },

  {
    id: 206,
    title: "Lowe’s “Lowe’s x Cleveland Browns” Sweepstakes",
    type: "sweepstakes",
    prizes: "101 Winners: Grand: $10,000 Lowe’s Gift Card + Browns Helmet Signed by Joel Bitonio + Kobalt Browns Mini Toolbox + 46″ Kobalt Browns Workbench; (100) First Prizes: $10 Lowe’s E-Gift Cards; 50 US + DC, 18+ (Free MyLowe’s Rewards Account)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.lowes.com/events/register/nfl-cleveland-browns-event",
    added: "2026-10-19",
  },

  {
    id: 207,
    title: "Bravo Insider “Vanderpump Vegas” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Las Vegas Trip — RT Airfare, 4 Nights at The Vanderpump Hotel, $500 Dining Credit, Soleia Beach Daybed Rental + $200 Dining Credit + $500 Spending Money (ARV $4,972.17); 50 US + DC, 18+ (Free Bravo Insider Membership; 21+ for Hotel Check-In)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.bravotv.com/the-daily-dish/chance-to-win-a-trip-to-las-vegas-sweepstakes-details",
    added: "2026-10-19",
  },

  {
    id: 208,
    title: "iHeartRadio x JCPenney “Jingle Ball” Sweepstakes",
    type: "sweepstakes",
    prizes: "27 Winners: $3,500 NYC Trip for 2 (Airfare, Transfers, 2 Hotel Nights, Z100’s Jingle Ball Tickets Dec 11, Artist Experience) + JCPenney Gift Cards ($1,000/$750/$500/$250) + Signed Artist Merch (Total ARV $13,050); 50 US + DC, 18+ (Trip Drawing Closes Nov 15)",
    frequency: "Enter Daily",
    ends: "2026-12-20",
    url: "https://news.iheart.com/promotions/iheartradio-jingle-ball-x-jcpenney-sweepstakes-1925122/",
    hot: true,
    added: "2026-10-19",
  },




  {
    id: 223,
    title: "Dr Pepper “Football Tuition” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Tuition Award via Scholarship America — Payable to an Accredited US College/University/Trade School (Tuition, Fees, Books, Room & Board) or Toward Student Loans; May Be Gifted to One Designee (ARV $10,000); 50 US + DC, 18+ (Excl. PR & Territories)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://drpeppertuitiongiveaway.com/",
    hot: true,
    added: "2026-10-20",
  },


  {
    id: 235,
    title: "Sapporo “Flyaway to Japan” Sweepstakes",
    type: "sweepstakes",
    prizes: "(1) Grand: Trip for 2 to Tokyo — RT Coach Airfare, 4 Nights Hotel (Greater Tokyo Metro) + $1,500 Check (ARV $7,100) + (5) First: Onimusha Custom Fan Kits (ARV $1,000 Each); US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.sapporotojapan.com",
    added: "2026-10-21",
  },

  {
    id: 236,
    title: "Revance Therapeutics “Ultimate RHA Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "(4) Grand, Each: 5-Day/4-Night Trip for 2 to Miami or San Diego — RT Economy Airfare, 4 Nights (Fontainebleau Miami Beach or Catamaran Resort), Uber Gift Card, Choice Excursion, One RHA Treatment + $1,000 Check for Meals/Incidentals (ARV $7,900 Each; Total ARV $31,600); 50 US + DC, 22+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://rhacollection.com",
    added: "2026-10-21",
  },

  {
    id: 237,
    title: "Hallmark Channel “Countdown To Christmas” Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "(1) Grand: $20,000 Check + $250 Spoonful of Comfort Gift Card (ARV $20,250) + (11) Weekly: $1,000 + Spoonful of Comfort Package Each (Total ARV $32,759.89); 50 US + DC + PR, 18+",
    frequency: "Enter Weekly",
    ends: "2026-12-29",
    url: "https://christmasmoviegame.hallmarkchannel.com",
    hot: true,
    added: "2026-10-21",
  },

  {
    id: 238,
    title: "Ford “Mustang 5.0 Fever” Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "(1) Grand: 2026 Ford Mustang GT (Max MSRP $55,000) + Up to $5,000 in Ford Racing Parts Including Installation (ARV Up to $60,000); 48 Contiguous US + DC, Licensed Drivers, 18+",
    frequency: "Enter Once",
    ends: "2026-12-18",
    url: "https://www.mustang50fever.com",
    hot: true,
    added: "2026-10-21",
  },

  {
    id: 240,
    title: "Realtor.com “New Home for the Holidays” $100K Veteran Homebuyer Giveaway",
    type: "sweepstakes",
    prizes: "(1) Grand: $100,000 Cash Applied Toward a Qualifying Primary-Residence Home Purchase; 50 US + DC, 18+ (U.S. Military Service Members or Veterans Only)",
    frequency: "Enter Once",
    ends: "2026-12-17",
    url: "https://www.realtor.com/win-100k",
    hot: true,
    added: "2026-10-21",
  },

  {
    id: 241,
    title: "Travel + Leisure Vacations “Tickets For A Year” Sweepstakes",
    type: "sweepstakes",
    prizes: "(1) Grand: $3,000 in Ticketmaster E-Gift Cards (ARV $3,000); 50 US + DC, 21+ (Valid SSN/Tax ID)",
    frequency: "Enter Once",
    ends: "2026-12-08",
    url: "https://lnpromos.com/tfay10tnl",
    added: "2026-10-21",
  },

  {
    id: 242,
    title: "Celebrity Wheel of Fortune Sweepstakes",
    type: "sweepstakes",
    prizes: "Dream VIP Vacation or $10,000 Cash Prizes (Total ARV Up to $102,034); 50 US + DC (Excl. Territories), Age of Majority (Requires Free Wheel Watchers Club Membership)",
    frequency: "Enter Weekly",
    ends: "2026-12-19",
    url: "https://www.wheeloffortune.com",
    added: "2026-10-21",
  },

  {
    id: 250,
    title: "Montana Knife Company Ultimate Basecamp 4x4 RV Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Ridge XT Overlander 4x4 RV + Gear Package (Traeger Ironwood 885, MKC Culinary Set, $1,500 Boot Barn Gift Card, Solar Generator, Bakcou eBike, Vortex Optics, YETI Package, Sitka, Rumpl; ARV $183,000) OR $100,000 Cash Substitute + Gear (ARV $119,000); US (Excl. NY & FL) + DC, 18+ (Valid Driver\u2019s License)",
    frequency: "Enter Once",
    ends: "2026-12-01",
    url: "https://www.montanaknifecompany.com/pages/ultimate-basecamp-4x4-rv-giveaway",
    hot: true,
    added: "2026-10-22",
  },


  {
    id: 252,
    title: "Redline Society RS61 Twin Turbo F-150 Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Twin Turbo Ford F-150 (5.0L Coyote V8, 1,300+ WHP, MSRP ~$90,000) + $30,000 Cash Check (Total ARV $120,000); 50 US + DC, 18+ (No Purchase Necessary \u2014 Free Entry Path per Official Rules)",
    frequency: "Enter Once",
    ends: "2027-01-07",
    url: "https://redlinesociety.com/giveaways/rs61-twin-turbo-f150",
    hot: true,
    added: "2026-10-22",
  },

  {
    id: 253,
    title: "PCH Cadillac Escalade ESV Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Cadillac Escalade ESV 4WD Sport OR $75,000 Cash; US, 21+ (No Purchase Necessary; Free Mail-in Entry Option)",
    frequency: "Enter Once",
    ends: "2026-12-17",
    url: "https://www.pch.com/pages/giveaway-m002",
    hot: true,
    added: "2026-10-22",
  },

  {
    id: 256,
    title: "Korea Now \u201cAll You Imagine\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2 Round-Trip Economy Tickets to Incheon, South Korea (ARV $4,000) + 20 \u00d7 K-Beauty Skincare Products (ARV $30 Each; 21 Winners Total); 50 US + DC + Canada (Excl. QC), 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.koreanow.us",
    added: "2026-10-22",
  },

  {
    id: 257,
    title: "Hallmark Channel \u201cVery Merry Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 8-Day/7-Night Collette Christmas Markets of Austria & Germany Tour for 2 + $1,000 Check (ARV $10,398) + 103 Daily Prizes (Holiday Prize Packs, Cricut Machines, Biltmore Getaways, Gift Cards, Prepaid Cards; ARV $19,764.34; Total ARV $30,162.34); 50 US + DC + PR, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://verymerrygiveaway.hallmarkchannel.com",
    added: "2026-10-22",
  },



  {
    id: 268,
    title: "Visit Orlando Win an Orlando Family Vacation Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night Walt Disney World Trip for 4 \u2014 4 \u00d7 $250 Frontier Flight Vouchers, 3 Nights at a Moderate Disney Resort Hotel, 4 \u00d7 4-Day Park Hopper Tickets (ARV $4,950); 48 Contiguous US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://www.visitorlando.com/win-a-trip/",
    added: "2026-10-23",
  },

  {
    id: 269,
    title: "DAXXIFY 3 For 3 Sweepstakes",
    type: "sweepstakes",
    prizes: "(3) Winners: $7,200 Check Each for 3 Years of DAXXIFY Treatments (Total ARV $21,600); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.daxxify.com/lp/3for3-sweeps",
    added: "2026-10-23",
  },

  {
    id: 270,
    title: "Michelob Ultra Greenside Pass 2026 Sweepstakes",
    type: "sweepstakes",
    prizes: "Entry Period 4: (1) Custom Golf Club Fitting + Golf Clubs, Round of Golf for 4 at a TPC Course + 1-Yr 18 Birdies Subscription (ARV $4,900); (5) Grab & Go Golf Kits + 1-Yr 18 Birdies Subscription (ARV $89.14 Each; Total ARV $21,369); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.michelobultra.com/superioraccess/greenside26",
    added: "2026-10-23",
  },

  {
    id: 271,
    title: "2027 Genesis Invitational Dream Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Golf for 2 at Riviera Country Club (Preview Day Jan 25, 2027) + Honorary Observer + Backlot VIP Hospitality at the 2027 Tournament, Aventon E-Bike, 2 Vortex Rangefinders, Weeklong Grounds Passes (ARV $17,280) + 3 Runner-Up Prizes (2 Single-Day Grounds Tickets + Rangefinder, $660 Each); 50 US + DC, 18+ (Airfare/Hotel Not Included)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://genesisinvitational.com/2027-sweepstakes/",
    added: "2026-10-23",
  },

  {
    id: 272,
    title: "Good Sam Ultimate Ice Fishing Giveaway 2026",
    type: "sweepstakes",
    prizes: "(3) Grand: Ice Castle Fish House 6.5x12 V Special ($19,400 MSRP); 2-Night Stay at Trapper\u2019s Landing Lodge, Leech Lake MN ($1,799); Reed\u2019s Sporting Goods Ice Fishing Package ($1,700); US (Excl. PR) + Canada (Excl. QC), 18+",
    frequency: "Enter Once",
    ends: "2026-12-06",
    url: "https://gleam.io/8JzGD/the-ultimate-ice-fishing-giveaway-2026",
    added: "2026-10-23",
  },

  {
    id: 279,
    title: "Best Buy \u201cStore Speedrun\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night Minnesota Trip for 2 + 2-Minute Best Buy Store Speedrun to Keep Up to $20,000 in Tech + $7,000 Tax Payment (ARV $30,000) + 20 HP OMEN Laptops ($2,599.99 Each) + 100 \u00d7 $50 My Best Buy Certificates (Total ARV $86,999.80); 50 US + DC + PR, 18+ (or Age of Majority)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.bestbuy.com/store-speedrun-sweepstakes",
    hot: true,
    added: "2026-10-24",
  },

  {
    id: 280,
    title: "Renewal by Andersen \u201cRenew Your Home\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "(4) Grand: $25,000 Gift Certificates Each Toward Renewal by Andersen Products + Installation (Total ARV $100,000); 50 US (Excl. HI) + DC + BC/Ontario, Age of Majority (Retailer-Served Areas Only)",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://renewyourhome.featuredpromo.com/",
    added: "2026-10-24",
  },

  {
    id: 281,
    title: "Cricket Wireless \u201cZoo Atlanta Flyaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 4 to Zoo Atlanta \u2014 RT Coach Airfare, 2 Hotel Nights, Ground Transportation, 4 Zoo Tickets + $1,000 Prepaid Gift Card (ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-04",
    url: "https://www.cricketsweepstakes.com/zooatlanta",
    added: "2026-10-24",
  },



  {
    id: 285,
    title: "Pepsi \u00d7 Off Season \u201cCan Jacket\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "14,000 Winners: Mini NFL Puffer Can Jackets \u2014 900 Per Each of 15 NFL Teams + 500 Pepsi \u00d7 Off Season Designs (ARV $30 Each; Total ARV $420,000); 50 US + DC, 18+ (19+ AL/NE)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://offseasonpepsisweeps.com",
    added: "2026-10-24",
  },



  {
    id: 291,
    title: "Ford \u201cBronco Wild Fund\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Ford Bronco Big Bend SUV (Value Capped at $50,000 Incl. Fees/Tax) + $10,000 Check (Total ARV $60,000); 50 US + DC, 18+ (Valid Driver\u2019s License)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://fordeventreg.com/BWFGeneralRegistration",
    hot: true,
    added: "2026-10-25",
  },

  {
    id: 292,
    title: "House of Suntory \u201cJapan Travel Package\u201d Promotion",
    type: "sweepstakes",
    prizes: "Grand: Japan Trip for 2 \u2014 Round-Trip Economy Airfare, 4 Nights Tokyo + 2 Nights Kyoto, First-Class Shinkansen Tokyo\u2013Kyoto, Yamazaki Distillery Tour, Osaka Day Trip + Cocktail/Dining Experiences (ARV $21,550; Travel in 2027, No Alcohol in Prize); 50 US + DC, Canada (Excl. QC) & UK, 21+ (SMS Verification Required)",
    frequency: "Enter Once",
    ends: "2026-12-01",
    url: "https://house.suntory.com/mysuntorytime",
    hot: true,
    added: "2026-10-25",
  },

  {
    id: 294,
    title: "Visit Beloit \u201cConnect in Beloit\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2 Nights at Hotel Goodwin (~$300) + $100 Benedetti\u2019s Supper Club + $100 Butterfly Club + $50 Maxine\u2019s Social + $50 Rooftop at Hotel Goodwin Gift Cards (Total ~$600); 50 US + DC + Canada (Excl. QC), 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://visitbeloit.com/win/",
    added: "2026-10-25",
  },

  {
    id: 296,
    title: "FedEx \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Grand: 5-Day/4-Night Trip for 2 to Super Bowl LXI in LA \u2014 Airfare, 4 Hotel Nights, NFL Alumni Welcome Reception, Players Tailgate Party, 2 Lower-Level End-Zone/Corner Tickets + Gift Bag (ARV $39,500 Each) + Mid-Campaign: Trip for 2 to the 2027 NFL Draft (ARV $22,100) + 1 \u00d7 $10,000 Check, 1 \u00d7 $5,000 Check, 2 \u00d7 $2,500 Checks; 50 US + DC or Canada, Age of Majority (Free Online Registration Entry)",
    frequency: "Enter Once",
    ends: "2026-12-11",
    url: "https://www.fedex.com/nflsweeps",
    hot: true,
    added: "2026-10-25",
  },


  {
    id: 303,
    title: "Sony Electronics \u201cDallas Cowboys\u201d WH-1000XM6 Headphones Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: Sony x Cowboys WH-1000XM6 Headphones Each (ARV $459.99 Each); 50 US + DC (Excl. Territories), 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://cloud.email.sel.sony.com/SonyxCowboysHeadphones",
    added: "2026-10-26",
  },


  {
    id: 305,
    title: "Glenmorangie \u201cOnce Upon A Time In Scotland\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Night Trip for 2 to Tain, Scotland \u2014 Round-Trip Economy Flights, 3 Nights at The Glenmorangie House with Bed & Breakfast and Dinner, Ground Transport, Glenmorangie Distillery Tour + Highland Activities (ARV $4,800); US + DC, 21+ (Excl. UT)",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://glenmorangie.wyng.com/OnceUponATimeInScotland",
    added: "2026-10-26",
  },

  {
    id: 306,
    title: "Santa Margherita \u201cHoliday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "725 Winners: Set of 5 Scented Candles Inspired by Santa Margherita\u2019s Five Wines (ARV $77 Each); US, 21+ (Listed States Only \u2014 See Official Rules)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.santamargheritawines.com/holidaygiveaway",
    added: "2026-10-26",
  },







  {
    id: 329,
    title: "Sony Electronics Pittsburgh Steelers WH-1000XM6 Headphones Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners, Each: Sony x Steelers WH-1000XM6 Headphones (ARV $459.99 Each; Total ARV $2,299.95); 50 US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://cloud.email.sel.sony.com/SonyxSteelersHeadphones",
    added: "2026-10-28",
  },


  {
    id: 336,
    title: "MSC Cruises \u201cHoliday, and Make It Grand\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Up to 7 Guests: 7-Night Cruise Aboard MSC World Atlantic in the Grand Hamptons Villa, Valid One Year from Jan 2028 (ARV $30,000); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-21",
    url: "https://www.msccruisesusa.com/grand-hamptons-villa-sweepstakes",
    hot: true,
    added: "2026-10-29",
  },

  {
    id: 338,
    title: "Valpak \u201c$5,000 Holiday Haul\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check (ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-04",
    url: "https://valpak.com/holiday",
    added: "2026-10-29",
  },


  {
    id: 341,
    title: "Sony Electronics Seattle Seahawks WH-1000XM6 Headphones Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners, Each: Sony x Seahawks WH-1000XM6 Headphones (ARV $459.99 Each; Total ARV $2,299.95); 50 US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://cloud.email.sel.sony.com/SonyxSeahawksHeadphones",
    added: "2026-10-29",
  },



  {
    id: 349,
    title: "Dave Ramsey \u201cChristmas Cash\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: (1) Grand: $10,000 Cash Check + (8) Weekly: $500 Cash Each (Total ARV $14,000); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-20",
    url: "https://www.ramseysolutions.com/giveaway",
    hot: true,
    added: "2026-10-30",
  },

  {
    id: 350,
    title: "Pedigree \u201cPawliday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: PEDIGREE Pawliday Gift Box (Camera, Dog Bandana, Bowl, Mug, Toys, Treats, Winter Hat, Custom Photo Ornament; Box ARV $217) + a Year\u2019s Supply of PEDIGREE Dog Food + a Hand-Painted Recreation of Your Pawliday Portrait + Runner-Up Pawliday Gift Boxes; 50 US + DC, 18+ (Entry by Uploading a Holiday Pet Photo; Photo Not Judged)",
    frequency: "Enter Once",
    ends: "2026-12-05",
    url: "https://www.pedigree.com/pawliday",
    added: "2026-10-30",
  },



  {
    id: 357,
    title: "Tourism Whistler \u201cGo Bigger in Whistler\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 6-Night Trip for 2 to Whistler, British Columbia \u2014 Round-Trip Airfare, 6 Nights at The Westin Resort & Spa Whistler, 3-Day Lift Tickets, Ski/Snowboard Rentals, Dawn Patrol Heli-Skiing, Sightseeing Tour + Dinners (Approx. Value $14,000); US, 18+ (Excl. FL & NY)",
    frequency: "Enter Once",
    ends: "2027-05-05",
    url: "https://www.whistler.com/winter-contest/",
    added: "2026-10-31",
  },


  {
    id: 359,
    title: "Peet\u2019s Coffee \u201cHome for the Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners, Each: 4 Southwest One-Way Flight E-Passes (Round-Trip Travel for Winner + 1 Guest; Flights Only, No Hotel/Meals) (ARV $800 Each); US + DC, 19+ (Excl. RI & TN)",
    frequency: "Enter Once",
    ends: "2026-12-13",
    url: "https://www.peets.com/pages/holiday-giveaway",
    added: "2026-10-31",
  },

  {
    id: 360,
    title: "Bloomington Minnesota 2026 Holiday Giveaway",
    type: "sweepstakes",
    prizes: "Grand: $1,000 Mall of America Gift Card + 11 Runners-Up, Each: 2-Night Stay at a Participating Bloomington Hotel + $100 Mall of America Gift Card (Airfare Not Included); US + Canada (Excl. QC), 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.bloomingtonmn.org/holiday-savings-and-giveaway/",
    added: "2026-10-31",
  },


  {
    id: 362,
    title: "Hallmark Channel \u201cSnack Watch and Win\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Shopping Spree Check + 1-Year Supply of Orville Redenbacher\u2019s Microwave Popcorn + 6 Seasonings + Hallmark Channel Blanket (ARV $5,315.59) + 25 First Prizes: Popcorn Supply + Seasonings + Blanket ($315.59 Each) + 275 Weekly Prizes: Blanket + 6-Pack Popcorn + Seasoning ($53.67 Each; Total ARV $20,389.89); 50 US + DC, Age of Majority",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.snackwatchandwin.com",
    added: "2026-10-31",
  },



  {
    id: 369,
    title: "Pittsburgh Steelers x GEICO \u201cAway We Go\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners, Each + Guest: Trip to a 2026\u201327 Away Steelers Game \u2014 Round-Trip Coach Airfare for 2 (Up to $1,500), 2 Hotel Nights (ARV $600), Up to 2 Game Tickets (Up to $400), $700 Visa Gift Card, Luggage Prize Pack (ARV $270) + Autographed Jersey (ARV $350; ARV Up to $3,820 Each; $7,640 Total); US (Excl. NY & FL), 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://steelers.formstack.com/forms/geico_away_we_go_sweepstakes",
    added: "2026-11-01",
  },










  {
    id: 387,
    title: "Smirnoff Ice “Holiday Kayak” Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: Smirnoff Ice Branded Kayak Each (ARV $3,666.66 Each; Total ARV $7,333.32); US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.spiritspromos.com/smirnoff-ice/kayak-sweeps/en/submission/form",
    added: "2026-11-03",
  },

  {
    id: 388,
    title: "Jai Alai “Days” Sweepstakes",
    type: "sweepstakes",
    prizes: "20 Winners: Jai Alai Prize Pack Each \u2014 Branded Holiday Sweater, Beanie, Camp Mug + Socks (ARV Up to $100 Each); 48 Contiguous US + DC, 21+ (Void AK & HI)",
    frequency: "Enter Daily",
    ends: "2026-12-11",
    url: "https://www.hp2win.com/JAIALAIDAYS26",
    added: "2026-11-03",
  },




  
  {
    id: 406,
    title: "Macerich \u201cJingle All The Way To 100K\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $100,000 Cash (ARV $100,000) + 5 Winners Per Participating Shopping Center: Nespresso Coffee Machine Each (ARV $229 Each); 50 US + DC, 18+ (Must Live Within 100 Miles of a Participating Macerich Shopping Center)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://shoppingcentersweepstakes.com/",
    hot: true,
    added: "2026-11-05",
  },



  {
    id: 410,
    title: "Chewy Claus 2026 Sweepstakes",
    type: "sweepstakes",
    prizes: "14,000 Winners: Assorted Pet Goodie Box Each \u2014 Cat/Dog Toy or Treat, Multi-Pet, Shelter, Bird, Small Pet, Reptile or Horse Box (ARV $35 Each); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-24",
    url: "https://www.chewy.com/education/chewy-claus/form",
    added: "2026-11-05",
  },






  {
    id: 422,
    title: "Pepsi \u201cTake Flight with Pepsi\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand: Super Bowl LXI Trip for 2 (Feb 12\u201315, 2027, Inglewood, CA; ARV Up to $11,400) + 30 Weekly $200 NFLShop.com E-Gift Cards + 10 JetBlue Travel Certificate Packs (2 Certificates Each, $500/Pack; Total ARV $22,400); 50 US + DC, 18+ (19+ AL/NE)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://takeflightwithpepsi.com",
    hot: true,
    added: "2026-11-06",
  },

  {
    id: 423,
    title: "Corona Holiday Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "50 Grand: $200 Digital Gift Cards Each + 100 First: Corona-Branded Holiday Palm Trees (ARV $94.97 Each; Total ARV $19,497); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.coronausa.com/pages/holiday",
    added: "2026-11-06",
  },

  
  {
    id: 425,
    title: "Starbucks Customer Experience Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "Up to 1,200 Grand Prizes (100 Per Monthly Entry Period): $100 Starbucks Gift Cards Each (Total ARV $120,000); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-09-30",
    url: "https://starbucks-survey2.promo.eprize.com/register",
    added: "2026-11-06",
  },

  {
    id: 426,
    title: "Cutwater \u201cHoliday Home Makeover\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Check for a Holiday Home Makeover (Total ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.cutwaterspirits.com/2026CWHolidayHomeMakeover",
    added: "2026-11-06",
  },

  
  {
    id: 436,
    title: "Disney Imagination Campus \u201c2027 Teachers\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Winners: 4-Day/3-Night Walt Disney World Trip for 2 \u2014 RT Coach Airfare, 3-Night Resort Stay, 2 \u00d7 3-Day Park Hopper Tickets, $200 Disney Gift Card + $1,250 Tax Check (ARV $5,000 Each; Total ARV $75,000); 50 US + DC + PR, 21+ (Full-Time K-12 Teachers Only)",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://www.disneycampus.com/disneyteacherssweepstakes",
    hot: true,
    added: "2026-11-07",
  },

  {
    id: 437,
    title: "Hoonigan \u00d7 RWB \u201cSouseiki\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: One-of-One Porsche 997 Carrera S RWB \u2018Souseiki\u2019 Built by Akira Nakai + $35,000 Cash (ARV $135,000) + Runner-Up: 4 Rotiform Wheels + 4 Yokohama Tires (ARV $6,000); US, 18+ (Free Mail-In AMOE: 50 Entries per Card; 1 Entry per $1 Spent)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.rotiform.com/hoonigan-rwb-sweepstakes",
    hot: true,
    added: "2026-11-07",
  },

  {
    id: 438,
    title: "Terry\u2019s Chocolate \u201cRitual to Remember\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to a City in Europe \u2014 RT Coach Airfare, 4 Days/3 Nights Hotel + $500 Spending Cash (ARV $4,999); US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://ritualtoremember.terryschocolate.com",
    added: "2026-11-07",
  },

  {
    id: 439,
    title: "Jersey Mike\u2019s \u201cMy Way\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $3,000 in Jersey Mike\u2019s E-Gift Cards + $2,000 in Ticketmaster E-Gift Cards (ARV $5,000); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-13",
    url: "https://lnpromos.com/jerseymikes",
    added: "2026-11-07",
  },


  {
    id: 441,
    title: "SoFi \u201cMortgage Payoff\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Payment of Up to $500,000 Toward Winner\u2019s Primary Mortgage Balance (Lesser of $500,000 or Current Balance); 50 US + DC, 18+ (Must Have Existing Mortgage; Free AMOE via SoFi Coach Property Tracking)",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.sofi.com/mortgagesweeps/",
    hot: true,
    added: "2026-11-07",
  },

  {
    id: 442,
    title: "JaM Cellars \u201cButter Wines and Groceries FOR A YEAR\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Grocery Gift Card + $1,000 Instacart E-Gift Card + Limited-Edition Butter Wines Merch (ARV $6,500) + $5,000 Donation to Winner\u2019s Local Food Bank; US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://sipbutter.com",
    added: "2026-11-07",
  },

  {
    id: 453,
    title: "POM Wonderful \u201cSuper Week\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to Los Angeles for Super Bowl week (Feb 2027) \u2014 round-trip airfare, 4-night hotel, NFL Alumni Association events + $10,000 cash + 1-year supply of POM juice (ARV $15,718); US, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://superweektrip.com",
    hot: true,
    added: "2026-11-08",
  },

  {
    id: 455,
    title: "My Best Buy Rewards $1,000 Giveaway",
    type: "sweepstakes",
    prizes: "10 Winners: $1,000 in My Best Buy Rewards Certificates each (10 \u00d7 $100 certificates; Total ARV $10,000); 50 US + DC + PR, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-30",
    url: "https://www.bestbuy.com/MyBestBuyCertSweeps",
    hot: true,
    added: "2026-11-08",
  },


  {
    id: 458,
    title: "Visit Lauderdale \u201cWinterfest Get-Away\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2-night trip for 2 to Fort Lauderdale \u2014 Seminole Hard Rock Hotel stay, JetBlue round-trip airfare, dinners, Winterfest Boat Parade showboat tickets, water taxi vouchers (ARV $1,500); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-04",
    url: "https://sun-sentinel.secondstreetapp.com/Winterfest-Weekend-Sweepstakes-2026/",
    added: "2026-11-08",
  },

  {
    id: 462,
    title: "FCA US $100,000 Vehicle Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $100,000 Credit Toward a Dodge, Jeep, Chrysler, Ram, or Fiat Vehicle (ARV $100,000); US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://sweeps.stellantisexperiences.com",
    hot: true,
    added: "2026-11-09",
  },

  {
    id: 464,
    title: "White Claw \u201cPickup Truck\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Midsize Hybrid Off-Road Pickup Truck + $6,000 Check for Title, Registration & Extras (ARV up to $72,150; AK/HI Winners Get Cash ARV Instead); US incl. DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.whiteclaw.com",
    hot: true,
    added: "2026-11-09",
  },

  
  {
    id: 466,
    title: "Jim Beam \u201cHit The Beam\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "110 Winners: (90) Regular-Season: 85-Inch TV Each (ARV $1,000 Each); (20) Playoff: 85-Inch TV + $5,000 LoveSac Gift Card + Jim Beam Wall Clock, Neon Sign & Tabletop Keg/Drink Tower (ARV $6,245 Each; Total ARV $214,900); US incl. DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.hitthebeam.com",
    added: "2026-11-09",
  },

  {
    id: 467,
    title: "Viking \u201c8-Day Journey\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand + Companion: 8-Day Cruise of Winner\u2019s Choice (River, Mississippi, Oceans, or Expeditions), Airfare Included, Double Occupancy (ARV $16,396\u2013$26,996 per Cabin); US + Canada, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.vikingcruises.com",
    added: "2026-11-09",
  },

  
  {
    id: 469,
    title: "Stella Rosa \u201cStellabrate the Moment\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: (1) Grand: $10,000 Check (ARV $10,000); (50) First: Stella Rosa Branded Instant Camera + 10-Count Film Each (ARV $139.95 Each; Total ARV $16,997.50); US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.stellarosamoments.com",
    added: "2026-11-09",
  },

  {
    id: 470,
    title: "HGTV \u201cHome for the Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Cash; US, 18+ (Also Enterable Daily on FoodNetwork.com for an Additional Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://www.hgtv.com",
    added: "2026-11-09",
  },


  {
    id: 472,
    title: "Kraft Parmesan Cheese \u201cParmsgiving\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $4,900 Visa Gift Card + 1-Year Supply of Kraft Parmesan Cheese (12 \u00d7 8 oz Canisters; ARV $4,959); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-02",
    url: "https://kraftnaturalcheese.com/parmsgiving",
    added: "2026-11-09",
  },

  {
    id: 473,
    title: "AriZona \u201cLegends Tour\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Used 1990 Mazda Miata Wrapped in AriZona Green Tea Blossom Design (ARV $10,000); US, 18+ (Excl. AK & HI)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://drinkarizona.com",
    added: "2026-11-09",
  },





  
  {
    id: 487,
    title: "Magnum Ice Cream “Better With Ice Cream” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $500 Digital Voucher Each for Magnum Ice Cream Company Brands Products (Total ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.pdatapartners.com/hf/TMICC/Sweeps2026/",
    added: "2026-11-10",
  },

  {
    id: 488,
    title: "Blk Spr Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 1993 Dodge W-250 Extra Cab Cummins Diesel Truck (ARV $45,000); US, 18+ (Void MN, NY, RI)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://blk-spr.com",
    hot: true,
    added: "2026-11-10",
  },

  {
    id: 489,
    title: "Marriott Bonvoy “Super Bowl Sleepover” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night Trip for 2 to Super Bowl LXI at SoFi Stadium — Airfare, Hotel, 2 Game Tickets, 1 Night in the Super Bowl Suite + $4,050 Check (ARV $20,250) + (5) $500 Marriott Bonvoy GiftCards + (16) $100 Marriott Bonvoy GiftCards + (32) $100 NFL Shop eGift Cards (Total ARV $27,550); 50 US + DC, 18+ (Also AU, BR, CA, FR, DE, MX, ES, UK)",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://www.joinmarriottbonvoy.com/superbowlsleepoversuite",
    hot: true,
    added: "2026-11-10",
  },

  {
    id: 490,
    title: "Avocados from Mexico “Guac Drops” Sweepstakes",
    type: "sweepstakes",
    prizes: "454 Winners: (2) Grand: Trip for 2 to the 2027 College Football Playoff National Championship in Las Vegas — Airfare, 2 Hotel Nights, Guac Box Suite Admission (ARV $30,000 Each) + 452 Weekly: $100 Fanatics Gift Cards, Guackets (ARV $150), Cornhole Sets (ARV $190) + Rodeo Grills (ARV $399); 50 US + DC, Age of Majority",
    frequency: "Enter Weekly",
    ends: "2026-12-04",
    url: "https://avocadosfrommexico.com/college-football",
    hot: true,
    added: "2026-11-10",
  },


  {
    id: 496,
    title: "Kellanova Sodexo “Shelf Care” Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: Grand: 2 Shelf Care Prize Packs (Rice Krispies Treats Robes, Pop-Tarts Fleece Blankets, Pringles PJ Pants, Cheez-It Socks, Eye Masks; ARV $330) + 50 Weekly Prizes (Robe $60, Blanket $55, PJ Pants $25, Socks $15 or Eye Mask $10 Each; Total ARV $1,750); US, 18+",
    frequency: "Enter Weekly",
    ends: "2026-12-01",
    url: "https://www.fallshelfcare2026.com",
    added: "2026-11-11",
  },

  
  
  
  {
    id: 500,
    title: "Murphy’s Diesel “Freedom” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2025 Ford F-550 + 2027 XLR Nitro Toy Hauler + 2026 Can-Am Mav R + $20,000 Cash (ARV $200,000; Cash Alternative = 1/3 ARV); US, 18+ (Excl. RI & MN)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://murphysdiesel.com",
    hot: true,
    added: "2026-11-11",
  },

  {
    id: 501,
    title: "Silversea “Black Friday Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 11-Night Mediterranean Cruise for 2, Lisbon to Barcelona (Mar 24–Apr 4, 2027) Aboard Silver Ray, Veranda Suite, Meals + Beverage Package, Taxes, Fees & Gratuities (ARV $18,720); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-07",
    url: "https://silverseablackfridaygetaway.com",
    hot: true,
    added: "2026-11-11",
  },


  {
    id: 503,
    title: "Hilton Grand Vacations Jackpot Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Deluxe Vacation for 2 — Winner’s Choice of Hawaii, Las Vegas or Orlando (ARV $18,600; $10,000 Cash Alternative) + 12 Monthly Prizes: 3 Nights Hilton Hotel + 250,000 Hilton Honors Points + $500 Spending Money (ARV $1,825 Each); 50 US + DC + PR + GU + VI, 25+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.hiltongrandvacations.com/lp/sweepstakes",
    hot: true,
    added: "2026-11-11",
  },

  {
    id: 504,
    title: "Good Hair Day Holiday Giveaway",
    type: "sweepstakes",
    prizes: "4 Winners: ghd Cashmere Collection Ultimate Styling Bundle ($818), ghd Duet Blowdry in Cashmere Beige ($449), ghd Chronos Max Festive Gift Set ($389), ghd Sculpt Festive Gift Set ($459); 50 US + DC (Excl. RI), 18+",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://www.ghdhair.com/us/sweepstakes-entry",
    added: "2026-11-11",
  },

  
  {
    id: 507,
    title: "Maverick “Rhythm and Flow” Sweepstakes",
    type: "sweepstakes",
    prizes: "31 Winners: Grand: $15,000 Check + 10 × $500 Virtual Prepaid Cards + 20 × $250 Virtual Prepaid Cards (Total ARV $25,000); 50 US (Excl. MA & MI) + DC, 21+ (Smokers; Free Age-Verified Account)",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.maverickcigarettes.com/RHYTHMANDFLOW",
    hot: true,
    added: "2026-11-11",
  },

  {
    id: 513,
    title: "Ferrero Rocher “Raise A Rocher” Sweepstakes",
    type: "sweepstakes",
    prizes: "113 Winners: (3) Grand: 4-Day/3-Night NYC Trip for 2 to the New Year’s Eve Gala Ball Drop at the Marriott Marquis Times Square — Airfare, Ball Drop View Suite, Gala Admission + $2,000 Check (Grand Entries Close Dec 6) + (110) Chocolate Pyramids, Champagne Flutes, Candles + Chocolate Bags ($6–$72 Each; Total ARV $77,900); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.raisearocher.com",
    hot: true,
    added: "2026-11-12",
  },

  {
    id: 514,
    title: "Gannett “Holiday Wish and Win” Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners: (2) $10,000 Checks, (2) $5,000 Checks + (8) $2,500 Checks (Total ARV $50,000); US & Canada (Excl. Quebec), 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://tennessean.gannettcontests.com/2026-Holiday-Wish--Win/",
    hot: true,
    added: "2026-11-12",
  },

  {
    id: 515,
    title: "Solo Stove “Gifts That Don’t Suck” Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: Grand: “Beast Mode Dream Backyard” Package — Fire Pit, Pi Prime Pizza Oven + Cart, 2 Adirondack Chairs, Projector Screen, 2 Torches + Autographed Football (ARV $2,929.93) + (3) Steelfire Griddle or Pi Prime Pizza Oven ($399.99 Each) + (2) Vista Projector Screens ($299.99 Each; Total ARV $4,529.88–$4,729.88); US, 18+ (Excl. RI)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://beastmode.solostove.com/",
    added: "2026-11-12",
  },

  {
    id: 516,
    title: "Jolene Coffee “Concerts for a Year” Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: $3,000 in Live Nation E-Gift Cards + (20) $100 Live Nation E-Gift Cards Each (Total ARV $5,000); US, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-01",
    url: "https://lnpromos.com/jolenecoffeecfay26",
    added: "2026-11-12",
  },

  {
    id: 517,
    title: "Continental Tire 2026 CRM Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Set of 4 Continental Passenger/Light-Truck Tires (ARV $1,200); 50 US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://continentaltire.com/newsletter-signup",
    added: "2026-11-12",
  },

  {
    id: 518,
    title: "Schaeffer’s “Stock Your Shelves” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,000 Schaeffer’s Gift Certificate + Schaeffer’s Branded Cooler (ARV $1,405); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-01",
    url: "https://schaeffers.powernationtv.com",
    added: "2026-11-12",
  },


  {
    id: 520,
    title: "Craftwell Cocktails “Cranberry Mule” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: Craftwell Cocktails Branded Mule Copper Mug Set Each (ARV $100 Each; Total ARV $1,000); AZ, CA, CO, ID, MT, NV, OR, WA Only, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.hp2win.com/CRAFTWELLMUG/",
    added: "2026-11-12",
  },

  {
    id: 521,
    title: "Kensington “Holiday Luxe Bundle” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Holiday Luxe Bundle — Deluxe Limited Editions of “The Plight Before Christmas” and “The Sleight Before Christmas” (Kate Stewart), “A Season of Secrets” (Fern Michaels) + Comfrt Dreamer Blanket (Est. Value ~$250); USA & Canada, 18+ (Void RI & Quebec)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.kensingtonbooks.com/holidayluxebundle/",
    added: "2026-11-12",
  },

  {
    id: 522,
    title: "Clubtails “Holiday Cash” Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: $500, $300 + $100 Gift Cards (Total ARV $900); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.hp2win.com/CLUBTAILSHOLIDAY26/",
    added: "2026-11-12",
  },


  {
    id: 528,
    title: "United Airlines “Somebody Find Phil” Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: Grand: 2 United Round-Trip Certificates to a Season 9 Destination + 2 More to LA + 2 Hotel Nights + Meal with Phil Rosenthal (ARV $37,500) + (8) Destination Prizes: 2 Round-Trip Certificates Each (ARV $32,000 Each; Total ARV $293,500); 50 US + DC, 21+ (Free MileagePlus Membership)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://somebodyfindphil.com",
    hot: true,
    added: "2026-11-13",
  },

  {
    id: 529,
    title: "LEIER “ALBA” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Round-Trip Economy Airfare to Alba, Italy + 3 Hotel Nights + Round-Trip Train Milan/Turin–Alba (ARV $4,999; Travel by Dec 31, 2027); 48 Contiguous US + DC, 21+ (Winner + Guest Both 21+)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://leierfragrances.com/pages/alba-sweepstakes",
    hot: true,
    added: "2026-11-13",
  },

  {
    id: 530,
    title: "Crav’n Flavor “Nashville New Year’s Eve” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Round-Trip Coach Airfare for 2 + 3 Nights at Omni Hotel Dec 30, 2026–Jan 2, 2027 + 2 Viewing Passes to Jack Daniel’s New Year’s Eve Live: Nashville’s Big Bash + Music City Attraction Pass for 2 + Gift Bag (ARV $4,200); 48 Contiguous US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-13",
    url: "https://www.visitmusiccity.com/cravn-nye-giveaway",
    hot: true,
    added: "2026-11-13",
  },

  {
    id: 532,
    title: "Clif Family “Napa Table” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Night Weekday Hotel Stay for 2 in Napa Valley + Culinary Box of Clif Family Farm Products + Farm-to-Table Lunch for 2 at Clif Family Enoteca Tasting Salon, St. Helena, CA (Total ARV $2,500; Transportation Not Included; Weeknights Tue–Thu; Redeem by Apr 1, 2027); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.cliffamily.com/pages/napa-table-sweepstakes",
    hot: true,
    added: "2026-11-13",
  },

  {
    id: 533,
    title: "Guitar Center “Gear Giveaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners (One Per Package): Live Sound Package — Yamaha Mixer/Speakers/Subs ($8,353.85); DJ Package — AlphaTheta CDJ/DJM Setup ($6,475.00); Guitar Package — Marshall Amp + Gibson SG + Cab ($7,098.98); Drums Package — Zildjian Cymbals + Kit/Hardware ($4,579.73; Total ARV $26,507.56; Drawing Dec 30, 2026); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-24",
    url: "https://www.guitarcenter.com/gear-giveaway.gc",
    added: "2026-11-13",
  },



  {
    id: 538,
    title: "Cracker Barrel “Rockers Across America” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: Cracker Barrel Rocking Chair with Artwork in the Headrest Each (ARV $300 Each; Total ARV $3,000); 48 Contiguous US + DC, 18+ (No Rewards Account Required)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.crackerbarrel.com/rewards/sweepstakes",
    added: "2026-11-13",
  },

  {
    id: 539,
    title: "INSP “Grateful Gathering” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Vintage Bookshelf Board Games Set + Digital Photo Frame + John Wayne Brand Solid Wood Serving Board + John Wayne Made in America Puzzle + John Wayne Movie Night Snack Jar + $250 Visa Gift Card (Total ARV $571.00); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.insp.com/sweepstakes/grateful-gathering-sweepstakes/",
    added: "2026-11-13",
  },

  {
    id: 543,
    title: "Chime \u201cHoliday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand: $100,000 Cash + 5 \u00d7 $5,000, 10 \u00d7 $2,000, 20 \u00d7 $1,000 + 500 \u00d7 $100 (Total Value $215,000); 50 US + DC, 18+ (Existing Chime Members Only; Entry via Chime App / Instagram Challenges, Up to 68 Entries)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.chime.com/",
    hot: true,
    added: "2026-11-14",
  },

  {
    id: 544,
    title: "Celebrity Wheel of Fortune Giveaway 2026",
    type: "sweepstakes",
    prizes: "Up to 4 \u00d7 $10,000 Cash + Up to 4 Trips for 2: Greece 13 Nights (ARV $16,498), Japan 7 Nights (ARV $12,000), Tanzania 12 Nights (ARV $21,198), Thailand 15 Nights (ARV $12,298) (Total ARV up to $102,034); 50 US + DC, Age of Majority (Free Wheel Watchers Club Membership; 1 Entry per Episode)",
    frequency: "Enter Once",
    ends: "2026-12-19",
    url: "https://www.wheeloffortune.com/win/celebrity-giveaway",
    hot: true,
    added: "2026-11-14",
  },


  {
    id: 545,
    title: "JaM Cellars \u201cButter Gift\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Grocery Gift Card + $1,000 Digital Instacart Gift Card + Butter Wines Branded Swag (ARV $6,500); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://jamcellars.com/",
    added: "2026-11-14",
  },

  {
    id: 546,
    title: "Mike\u2019s Harder \u201cGaming System\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: Gaming Console Package + Curved Ultra-Wide WQHD Monitor + Ergonomic Gaming Chair Each (ARV $1,800 Each; Total ARV $18,000); US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.mikeshard.com/",
    added: "2026-11-14",
  },

  {
    id: 547,
    title: "Martin\u2019s \u201cVery Merry\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Weber Searwood 600 Pellet Grill (ARV $1,015), Blackstone 36\u201d Griddle Bundle (ARV $615), Intex PureSpa Plus 6-Person Hot Tub (ARV $695) \u2014 Each with Rolls; US, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.verymerrymartins.com/",
    added: "2026-11-14",
  },

  {
    id: 548,
    title: "Angel Studios \u201cHershey\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "30 Winners: $100 Freddy\u2019s Gift Card + 4 Hershey Movie Tickets Each (ARV $150 Each; Total ARV $4,500); US, 18+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.angel.com/",
    added: "2026-11-14",
  },


  {
    id: 550,
    title: "Music City \u201cHoliday Trip to Music City\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Trip for 4 to Nashville, Dec 18\u201321, 2026: 3-Night Stay at The Chloe Nashville, 4 VIP Tickets to Country Roads USA Christmas Show, 4 Goo Goo Cluster Workshops, 2 Nashville Attractions Passes + 2 Music City Gift Bags (ARV $3,993); US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-03",
    url: "https://www.visitmusiccity.com/holiday-trip-musiccity-giveaway",
    added: "2026-11-14",
  },



  {
    id: 555,
    title: "VanLife US \u201cVL14\u201d \u2014 Restored 1977 Airstream Excella 500 + Ford F-150 + $20K Cash",
    type: "sweepstakes",
    prizes: "1 Winner: Fully Restored 1977 Airstream Excella 500 ($81,500) + 2022 Ford F-150 ($39,500) + $20,000 Cash (Total ARV $141,000; Winner Announced Dec 16, 2026); US + Canada, 18+ (Free Mail-in AMOE; Purchases Earn Extra Entries)",
    frequency: "Enter Once",
    ends: "2026-12-11",
    url: "https://vanlife.us/pages/vintage-restored-1977-airstream",
    hot: true,
    added: "2026-11-15",
  },


  
  {
    id: 557,
    title: "Boost Mobile \u201c12 Days of Giveaways\u201d Sweepstakes (12 Days of Boostmas)",
    type: "sweepstakes",
    prizes: "58 Prizes: Samsung Devices, $1,000 VISA Gift Cards, Mike Tyson Signed Gear Bundle + Grand Samsung Bundle \u2014 Galaxy S26 Ultra, Galaxy Tab A11+ 5G, Galaxy XR, Galaxy Buds4, Galaxy Watch9 (Total ARV $42,347.32; Daily Drawings Dec 10\u201321); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-20",
    url: "https://boost12daysofgiveaways.com",
    hot: true,
    added: "2026-11-15",
  },


  
  {
    id: 562,
    title: "Crutchfield \u201c$350 November\u201d Gift Card Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $350 Crutchfield Gift Card; US, 18+ (Entry via Crutchfield Email Signup)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.crutchfield.com",
    added: "2026-11-15",
  },

  {
    id: 565,
    title: "HGTV \u201cHoliday Dough\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check (ARV $5,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.hgtv.com/sweepstakes/holiday-dough",
    added: "2026-11-16",
  },
  {
    id: 566,
    title: "TLC / Food Network \u201cSeason to Shine\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check (ARV $5,000); 50 US + DC, 21+ (Also Enterable at FoodNetwork.com \u2014 Same Drawing)",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://tlc.com/sweepstakes/",
    added: "2026-11-16",
  },

  {
    id: 567,
    title: "The Little Potato Company \u201cLittle Holiday Happiness\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "30 Winners: 15 US \u00d7 $1,000 Grocery Store Gift Card (Winner Picks Store) + 15 Canadian \u00d7 $1,000 CAD (Total US ARV $15,000); 50 US + DC + Canada, 18+ (Void PR, Guam, USVI)",
    frequency: "Enter Once",
    ends: "2027-01-06",
    url: "https://www.littlepotatoes.com/holiday-happiness/",
    added: "2026-11-16",
  },

  {
    id: 568,
    title: "Sony Electronics \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand Prize: Trip for 2 to Super Bowl LXI in Los Angeles, Feb 12\u201315, 2027 \u2014 RT Coach Airfare, 3 Hotel Nights, $300 Amex Gift Card, 2 Game Tickets (ERV $10,000); 50 US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://cloud.email.sel.sony.com/SonyxNFLSuperBowlLXI",
    added: "2026-11-16",
  },

  {
    id: 569,
    title: "American Airlines \u201cLonghorn Perks\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2-Night Trip for 2 to Nashville \u2014 Texas Longhorns vs. Vanderbilt: Hotel, RT Airfare, Game Tickets + $200 Cash (ARV $2,300); US, 18+ (19+ AL/NE; Free AAdvantage Membership Required)",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://www.aa.com/longhornsperks",
    added: "2026-11-16",
  },

  {
    id: 570,
    title: "Kelley Blue Book \u201cRoute 66 Passport\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "100 Winners: $500 Digital Cash Card Each Toward a Road Trip (Total ARV $50,000); 50 US + DC, 18+ (Up to 6 Entries \u2014 1 Per Completed Map Activity/Trivia)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.kbb100roadtrip.com",
    added: "2026-11-16",
  },

  {
    id: 571,
    title: "Frito-Lay \u201cGameday Experiences\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "128 Winners: 32 NFL Game Trips for 2 \u2014 Airfare, Hotel, Game Tickets, Parking + $750 Cash (ARV up to ~$5,250 Each) + 64 NFL Merchandise Prizes + 32 Autographed Memorabilia (Total ARV $184,152); 50 US + DC, 18+ (19+ AL/NE; Entry via Participating Product UPC Code or Free AMOE)",
    frequency: "Enter Daily",
    ends: "2026-12-06",
    url: "https://www.tostitosgamedayexperiences.com",
    hot: true,
    added: "2026-11-16",
  },

  {
    id: 572,
    title: "Visit Orlando / Tripadvisor \u201cCommon Ground: Orlando Edition\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 8-Night Orlando Dream Vacation \u2014 RT Airfare, Hotel/Resort of Winner\u2019s Choice, $8,000 Theme-Park/Attraction Funds + Visit Orlando Planning Session (ARV $15,000); US + DC + Canada + Mexico + UK, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://tripadvisor.shorthandstories.com/common-ground-orlando-edition-sweepstakes/",
    added: "2026-11-16",
  },

  {
    id: 573,
    title: "Al Capone \u201cSeason of Giving\u201d Cash Giveaway",
    type: "sweepstakes",
    prizes: "8 Winners: $500 Check Each (Total ARV $4,000; 1 Per Weekly Drawing); 50 US + DC, 21+ (Tobacco Consumers Only; Excl. MA, MI, IA, VA)",
    frequency: "Enter Daily",
    ends: "2026-12-16",
    url: "https://www.alcapone-us.com/sweepstakes",
    added: "2026-11-16",
  },

  {
    id: 574,
    title: "Sparkling Ice \u201cFuel Your Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: Grand: $2,500 Gift Card + 3 \u00d7 $500 Fuel Gift Cards (Total ARV $4,000); 50 US + DC, 18+ (Entry via 30-Second Game; Receipt Upload or Free Mail-in AMOE Earns 5 Bonus Entries/Day)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.sparklingicefuelyourholidays.com",
    added: "2026-11-16",
  },


  {
    id: 585,
    title: "ABC The View “Italy” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Emerald Raiya Italy Cruise for 2 (ARV $36,657.60); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://theview.abcaudiencegiveaways.com/emeraldcruises",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 587,
    title: "Choice Hotels “Choice Privileges” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Hawaii/Las Vegas/Orlando 7-Night Trip for 2 + 2M Points (ARV $19,400) or $10,000 Cash; 12x Monthly Vacation Package (ARV $1,525); 50 US + DC, PR, GU, VI, 25+ (Free Choice Privileges Membership Required)",
    frequency: "Enter Once",
    ends: "2027-04-30",
    url: "https://www.bluegreenvacations.com/lp/choicesweepstakes",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 588,
    title: "Jordan’s Furniture “Winter Wishes” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Jordan’s Furniture Gift Card + Personalized In-Home Design Services (ARV $10,000); CT, MA, ME, NH, NJ, NY, RI, VT, 18+, Must Live Within Delivery Radius",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://www.jordanssweeps.com",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 589,
    title: "Honda “Bring Home the Braap” CRF450R Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2027 Honda CRF450R Motorcycle (ARV $10,099); 50 US + DC (excl. RI, NY, FL), 18+",
    frequency: "Enter Once",
    ends: "2027-05-16",
    url: "https://powersports.honda.com/crf450rbringhomethebraapsweepstakes",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 590,
    title: "Tourism Golden “Winter Ski Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Winter Ski Trip for 2 to Golden, BC (ARV $10,000 CAD); Canada (excl. Quebec), US (excl. NY, WA, FL), UK, 19+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.tourismgolden.com/giveaway",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 591,
    title: "Eggland’s Best “Egg-citing Hallmark Holiday” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Check + Holiday Package (ARV $5,113.74); 7x Weekly $250 Gift Card Package (ARV $363.74); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-22",
    url: "https://www.ebfamilysweeps.com/",
    added: "2026-11-17",
  },

  
  {
    id: 593,
    title: "C-A-L Ranch “November” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Oxcart Territory Dump Trailer (ARV $899); US, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.calranch.com/contests",
    added: "2026-11-17",
  },

  {
    id: 605,
    title: "Frontier “First to Fly” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Elite Gold Status or 20,000 Qualifying Miles, 3 Winners (ARV $475 Each; Total ARV $1,425); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://signup.flyfrontier.com/first-to-fly-sweepstakes",
    added: "2026-11-18",
  },


  {
    id: 607,
    title: "Crate & Kids “Ultimate Kids Gift” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $2,885 Kids Gift Bundle incl. $500 Crate & Kids, Petite Keep Grand Trunk & Padlock, Banwood Balance Bike + Gift Cards from Mushie, Barefoot Dreams, SuperSmalls, Bookroo & Babiators (ARV $2,885); Continental US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-13",
    url: "https://www.crateandbarrel.com/kidsultimategiftgiveaway",
    added: "2026-11-18",
  },

  {
    id: 608,
    title: "Food Network “Season of Sweetness” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Cash Check + 4 VIP Tickets to Museum of Ice Cream (ARV $10,356); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-21",
    url: "https://foodnetwork.com/sweetgiveaway",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 609,
    title: "Hot Wheels “Ram Trucks” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Ram 1500 Truck (ARV up to $70,000); US, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-14",
    url: "https://ram.hotwheelssweepstakes.com/",
    hot: true,
    added: "2026-11-18",
  },



  {
    id: 611,
    title: "Food Network “Enchanting Bakes and Magical Escapes” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 5-Day/4-Night Trip for 4 to Universal Orlando Resort incl. Airfare, Hotel & 4-Day Park-to-Park Tickets (ARV $5,509.72); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-09",
    url: "https://www.foodnetwork.com/sponsored/sweepstakes/enchanting-bakes-and-magical-escapes-sweepstakes",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 612,
    title: "Valpak “Holiday Haul” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Cash (ARV $5,000); US, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-04",
    url: "https://valpak.com/holiday",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 614,
    title: "House of Suntory “Japan Travel Package” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Travel Voucher for 2 to Japan incl. Airfare, 4 Nights Tokyo, 2 Nights Kyoto, First-Class Rail, Yamazaki Distillery Visit & Osaka Day Trip (ARV $21,550); US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-01",
    url: "https://mysuntorytime.prod.fooji.com/",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 615,
    title: "Ramsey “Cash Giveaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Cash + 8 Weekly $500 Cash Prizes (Total ARV $14,000); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-20",
    url: "https://www.ramseysolutions.com/giveaway/ramsey-cash-giveaway",
    hot: true,
    added: "2026-11-18",
  },


  {
    id: 617,
    title: "Jordan's Furniture “Winter Wishes” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Jordan's Furniture Gift Card (ARV $10,000); CT, MA, ME, NH, NJ, NY, RI, VT, 18+ (Must Live Within a Jordan's Delivery Radius)",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://www.jordanssweeps.com",
    hot: true,
    added: "2026-11-19",
  },

  {
    id: 619,
    title: "Wine Enthusiast × Les Dauphins “Win a Trip to Paris” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/3-Night Trip for 2 to Paris incl. Round-Trip Economy Airfare, 3 Nights at Hotel & Spa Saint-Jacques, Eiffel Tower Summit-Access Tour & €200 Dinner Allowance (ARV $5,000); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-05",
    url: "https://lesdauphins-winatriptoparis.com/",
    hot: true,
    added: "2026-11-19",
  },


  {
    id: 622,
    title: "Hawaiian Bros “Trip to Hawaii” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to Hawaii incl. Transportation, Airfare, Lodging & Excursions (Up to $5,000 Max Value); AZ, AR, IL, IA, KS, MO, NE, NV, OK, OR, TN, TX Only, 18+ (Max 2 Entries/Day Across All Methods)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.hawaiianbros.com",
    hot: true,
    added: "2026-11-19",
  },

  {
    id: 623,
    title: "The Spruce “Black Fri-yay” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $500 Amazon Gift Card (ARV $500); US, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.thespruce.com/sweepstakes/entry?brandId=thespruce&sweepId=spr-flash-blkfri-1126-eo",
    added: "2026-11-19",
  },


  {
    id: 625,
    title: "Avelo “McKinney's Hometown Airline” Sweepstakes",
    type: "sweepstakes",
    prizes: "11 Winners: Grand — New Year's Eve Trip for 2 to Las Vegas, Dec 30, 2026–Jan 3, 2027 (RT Avelo Flights from McKinney DTX, 3 Nights Golden Nugget, Zipline Tickets, Fremont Street NYE Wristbands, $300 Food/Beverage Credit; ARV up to $1,888) + 10 × Round-Trip Economy Flight for 2 (ARV $598 Each; Total ARV $7,868); Texas Residents Only, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.aveloair.com/AveloDTXSweepstakes",
    added: "2026-11-19",
  },

  {
    id: 626,
    title: "MRT Tires “Final Tire Set of the Year” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Set of 4 MRT Tires, Any Type/Size (Value up to $2,280); US, 18+ (US Shipping Address Required)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://mrt.tires/blogs/the-tread-thread/final-mrt-tire-set-giveaway-of-the-year",
    added: "2026-11-19",
  },

  {
    id: 629,
    title: "Ole Smoky \u201cGrammy Museum After Party Flyaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for Winner + 3 Guests to Los Angeles for the Grammy Museum\u2019s Grammy Awards After Party \u2014 Round-Trip Coach Airfare for 4, 2 Hotel Nights (2 Rooms), Ground Transport, $150 Rideshare Credits + Four $150 Visa Gift Cards + 4 After-Party Tickets (ARV $7,500); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://roadshow.olesmoky.com/",
    hot: true,
    added: "2026-11-20",
  },

  {
    id: 630,
    title: "Bravo Insider \u201cWatch What Happens Live Audience Experience\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for Winner + Guest to NYC \u2014 Round-Trip Airfare, 3-Night Hotel, Airport Transfers, $500 Spending Money + Attend a Live Taping of Watch What Happens Live with Andy Cohen (ARV $4,800); 50 US + DC, 21+ (Free Bravo Insider Membership)",
    frequency: "Enter Once",
    ends: "2027-01-11",
    url: "https://www.bravotv.com/bravo-insider-watch-what-happens-live-with-andy-cohen-sweepstakes-2026",
    added: "2026-11-20",
  },


  {
    id: 632,
    title: "iHeartRadio \u201cHolidays Taste Better with Ghirardelli\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "36 Winners: Grand: $1,500 Publix Gift Card + Ghirardelli Holiday Bundle (ARV $1,700) + (5) $100 Publix Gift Cards, (10) $50 Publix Gift Cards, (20) $25 Publix Gift Cards (Total ARV ~$3,200); AL, DC, FL, GA, KY, NC, SC, TN, VA, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://news.iheart.com/promotions/the-holidays-taste-better-with-ghirardelli-1924835/",
    added: "2026-11-20",
  },

  {
    id: 633,
    title: "M&M\u2019s \u201c2026 Heroic\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "673 Winners: (3) Grand: 3\u20135 Night Disney Cruise Line Vacation for 2 (Disney Dream/Fantasy/Wish from Port Canaveral) + $1,500 Check (ARV ~$10,000 Each) + (670) First: $150 Disney+ Gift Cards, $200 Disney Gift Cards, $4,600 Disney Shopping Sprees, $150 Film Tickets, $50 M&M\u2019S Product (Total ARV $155,250); 50 US + DC, 18+ (Online Entry via Marked-Product QR Scan; Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://www.mms.com/en-us/marvel",
    hot: true,
    added: "2026-11-20",
  },

  {
    id: 636,
    title: "Kellogg\u2019s \u201cFun In The Making\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "305 Winners: (5) Grand: $500 Shutterfly Gift Cards Each + (300) $100 Shutterfly Gift Cards Each (Total ARV $32,500); 50 US + DC, 18+ (Receipt Upload or Free Mail-in AMOE; Limit 5 Entries/Day, 25 Total)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.kelloggsfuninthemaking.com",
    hot: true,
    added: "2026-11-21",
  },

  {
    id: 637,
    title: "Sports Illustrated Resorts Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: Grand: College Football National Championship Experience \u2014 $1,000 Ticketmaster E-Gift Card + $1,500 Travel Credit (ARV $2,500) + (7) Ultimate Tailgate Packages \u2014 Smoker (Up to $2,000), YETI Cooler ($295) + $150 Grocery Card (ARV $2,445 Each) + (1) Away Game Experience \u2014 $1,000 Ticketmaster Card + $200 Travel Credit (ARV $1,200; Total ARV $20,815); 50 US + DC, 28+",
    frequency: "Enter Once",
    ends: "2026-12-02",
    url: "https://gameon.sportsillustratedresorts.com/sweepstakes-2026",
    added: "2026-11-21",
  },

  {
    id: 638,
    title: "Electrolit \u201cHoliday Hydration\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "210 Winners: (10) Grand: Two $500 The North Face Gift Cards Each (ARV $1,000 Each) + (200) First: Electrolit Beanies (ARV $18 Each; Total ARV $13,600); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://hydrateandwin2026.com",
    added: "2026-11-21",
  },

  {
    id: 639,
    title: "Fireball \u201cHoliday Spirit\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Up to 20 Winners: Fireball Holiday Swag Bags \u2014 Sweater, Beanie, Silicone Shot Cup, Scarf (ARV $65 Each; Total ARV $1,300); 50 US + DC, 21+ (Valid Driver\u2019s License or Government Photo ID)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.fireballholiday.com",
    added: "2026-11-21",
  },

  {
    id: 643,
    title: "The View and Emerald Cruises and Tours Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Emerald Raiya Cruise Departing Aug 14, 2027 \u2014 Balcony Stateroom, Wi-Fi, Meals/Drinks, Gratuities, Airport Transfers, Excursions, Round-Trip Economy Air for 2 + $250 Spa Credit Per Guest (ARV $26,184); US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://theview.abcaudiencegiveaways.com",
    hot: true,
    added: "2026-11-22",
  },

  {
    id: 644,
    title: "Tito\u2019s Holiday Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "400 Winners: 2 Limited-Edition Tito\u2019s Ugly Sweaters Each (ARV $33 Each; Total ARV $13,200); Legal Residents of 47 States (Excl. ME, VA, CA) + DC + PR, 21+",
    frequency: "Enter Once",
    ends: "2026-12-09",
    url: "https://www.titosvodka.com/holiday",
    added: "2026-11-22",
  },

  {
    id: 645,
    title: "Groupon \u201cDrift Into\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Grand: Trip for 4 to Universal Studios Hollywood \u2014 Round-Trip Airfare, 2 Nights Sheraton Universal, Ground Transport, 2-Day Park Admission (ARV $4,450) + 2nd: $300 Groupon Bucks + 3rd: $150 Groupon Bucks (Total ARV $4,900); US + DC, 18+ (Free Groupon Account; Daily Check-In)",
    frequency: "Enter Daily",
    ends: "2026-12-13",
    url: "https://www.groupon.com/sweepstakes/universal-studios-2026",
    added: "2026-11-22",
  },

  {
    id: 646,
    title: "ExxonMobil / Mobil 1 Universal Studios Hollywood Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + 3 Guests: 3-Night Trip to Universal Studios Hollywood \u2014 Round-Trip Coach Airfare, 3 Nights Sheraton Universal (2 Rooms), Airport Transfers, Four 2-Day Park Tickets (ARV $3,000); US + DC, 21+ (Entry Enrolls in Free Mobil 1 DR1VRS Club)",
    frequency: "Enter Once",
    ends: "2026-12-07",
    url: "https://loveofdriving.mobil.com/mobil-1-dr1vrs-club/engage/universalsweeps/enter-to-win",
    added: "2026-11-22",
  },

  {
    id: 647,
    title: "Anastasia Beverly Hills \u201cHoliday Glow Up\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 1-Year Supply of Makeup as $1,800 ABH Online Store Credit ($150/Month \u00d7 12 Months; ARV $1,800); US + DC, 18+ (Excl. RI; Free ABH Inner Circle Loyalty Signup)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.anastasiabeverlyhills.com/pages/holiday-giveaway",
    added: "2026-11-22",
  },

  {
    id: 649,
    title: "Scholastic \u201cHarry Potter\u201d November Parents Giveaway",
    type: "sweepstakes",
    prizes: "7 Winners: Harry Potter Starter Kit Each \u2014 Illustrated Edition, TV Tie-in Edition + Interactive Edition of Philosopher\u2019s/Sorcerer\u2019s Stone, Cookbook & Baking Book Boxed Set + Klutz Friendship Bracelet Making Kit (ARV $145 Each; Total ARV $1,015); US, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.scholastic.com/parents/books-and-reading/book-lists-and-recommendations/harry-potter-series.print.html",
    added: "2026-11-22",
  },

  {
    id: 654,
    title: "Lowe's “Home for the Holidays” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Winner's Choice of $500,000 Builder's Credit Toward a New Home OR $300,000 Cash Check (ARV $300,000–$500,000); 50 US + DC, 18+ (Free MyLowe's Rewards Membership; Entry via Lowe's App — Initial Entry Once, Daily Bonus Entries via Purchase or Free Mail-in)",
    frequency: "Enter Once",
    ends: "2026-12-15",
    url: "https://www.lowes.com/events/register/sweepstakes/home-for-the-holidays-sweepstakes",
    hot: true,
    added: "2026-11-23",
  },

  {
    id: 655,
    title: "Toyota “Gameday Giveaways” Sweepstakes",
    type: "sweepstakes",
    prizes: "1,349 Winners: Grand — Choice of New 2026/2027 Toyota (Up to $86,135 MSRP) + $30,000 Check (ARV $116,135) + Super Bowl LXI & LXII Trips for 2, NFL Game Trips, Autographed Jerseys, Gift Cards (Total ARV $474,135); 50 US + DC, 18+ (1 Entry per Entry Period — 22 Periods Across the Season)",
    frequency: "Enter Weekly",
    ends: "2027-02-14",
    url: "https://toyotasgamedaygiveaways.com",
    hot: true,
    added: "2026-11-23",
  },

  {
    id: 656,
    title: "U.S. Bank “Ultimate Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "11 Winners: Grand — 2 Tickets to Super Bowl LXI (Feb 14, 2027) + Round-Trip Airfare for 2, Up to 4 Hotel Nights + $1,000 Spending Money (ARV $19,750) + 10 × $250 NFLShop.com Gift Cards (Total ARV $22,250); 50 US + DC, 18+ (Enter by Scanning QR Code at a U.S. Bank Branch or Free Mail-in Postcard)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://usbank.readysweeps.com/",
    hot: true,
    added: "2026-11-23",
  },

  {
    id: 657,
    title: "Corona Premier “Golf 2026” Sweepstakes",
    type: "sweepstakes",
    prizes: "205 Winners: 5 Grand — 3-Day/2-Night Golf Trip for 4 (Airfare, Hotel, Golf Bundles, $1,200 GolfNow Code + $750 Spending Money; ARV up to $19,967 Each — Final Grand Trip to San Diego) + 100 × Golf Bundles + $200 GolfNow Codes (ARV $350 Each) + 100 × Golf Bundles (ARV $150 Each; Total ARV $149,835); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.coronausa.com/pages/golf-2026",
    hot: true,
    added: "2026-11-23",
  },

  {
    id: 658,
    title: "Ritas “Cash In With Ritas” Sweepstakes",
    type: "sweepstakes",
    prizes: "372 Winners: 7 × $1,000 Venmo Credit or Prepaid Card + 365 × $250 Venmo Credit or Prepaid Card (1 Daily Winner; Total ARV $98,250); 50 US + DC, 21+ (Enter via Web, QR Code, Facebook, Instagram, or X)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.playmaker.beer/cashinwithritas",
    added: "2026-11-23",
  },

  {
    id: 659,
    title: "iHeartRadio “ALTer EGO” Flyaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 4 to the 2027 iHeartRadio ALTer EGO Concert in Los Angeles — Round-Trip Airfare for 4, 2 Hotel Nights (2 Rooms), Ground Transport + 4 Concert Tickets (ARV $4,960); 50 US + DC, 18+ (Enter via iHeartRadio App or Participating Station Website)",
    frequency: "Enter Daily",
    ends: "2026-12-27",
    url: "https://news.iheart.com/promotions/win-a-trip-to-our-2027-1934709/",
    added: "2026-11-23",
  },

  {
    id: 660,
    title: "Breckenridge “Spa and Wellness” Giveaway 2026",
    type: "sweepstakes",
    prizes: "1 Winner: 4 Nights at Grand Colorado on Peak 8 + $5,000 Check + $500 Infinity Spa Certificate (ARV $7,000); 50 US + DC, 21+ (Entry Form Asks for Household Income + Marketing Consent)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://bestofbreck.com/breckenridge-spa-and-wellness-giveaway-2026/",
    added: "2026-11-23",
  },

  {
    id: 664,
    title: "Tide Cleaners “Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Grand: 2 Tickets to Super Bowl LXI (Feb 14, 2027, SoFi Stadium) + $3,000 E-Check for Travel/Lodging Each (ARV $13,000 Each; Total ARV $52,000 Incl. Matching Store-Owner Prizes); 48 Contiguous US + DC, 18+ (Must Live Within 50 Miles of a Tide Cleaners Location)",
    frequency: "Enter Daily",
    ends: "2026-12-15",
    url: "https://try.tidecleaners.com/nfl-super-bowl-lxi-sweepstakes/",
    hot: true,
    added: "2026-11-24",
  },

  {
    id: 665,
    title: "Valvoline “Oil Change on Us” Sweepstakes",
    type: "sweepstakes",
    prizes: "400 Winners: $50 Advance Auto Parts or Carquest Gift Card Each (50 Per Weekly Entry Period; Total ARV $20,000); 50 US + DC + PR, 18+ (Free Entry by Email — No Purchase Necessary)",
    frequency: "Enter Weekly",
    ends: "2027-01-05",
    url: "https://www.valvolineglobal.com/en/promotions/advance-auto-parts/weeklywinners/",
    added: "2026-11-24",
  },

  {
    id: 666,
    title: "Travel + Leisure Vacations “2-2-2 Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Pro Sports Getaway — 2 Game Tickets, 2 Hotel Nights, 2 Round-Trip Coach Airfare + $200 Uber Gift Card (ARV Up to $3,000); 50 US + DC, 28+",
    frequency: "Enter Once",
    ends: "2026-12-30",
    url: "https://222getaways.com/pro-sport",
    added: "2026-11-24",
  },



  {
    id: 668,
    title: "USAA NFL “Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Super Bowl LXI — Round-Trip Coach Airfare, 3 Hotel Nights, 2 Game Tickets, 2 Tailgate Tickets, Ground Transport, Merch Up to $1,600 + $7,500 Cash Check (ARV $25,000); 50 US + DC, 18+ (USAA Membership Not Required)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://nflsweeps.usaaevents.com",
    hot: true,
    added: "2026-11-24",
  },

  {
    id: 673,
    title: "Dove Men “Holiday Playbook” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $20,000 Check (1 Winner) + (2) Bonus Prizes: $5,000 Check Each (Total ARV $30,000); 50 US + DC, 18+ (Free Mail-in AMOE for Extra Entries; No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://dovemenholidayplaybook.com",
    hot: true,
    added: "2026-11-25",
  },
  {
    id: 674,
    title: "Black Spur 1993 Dodge W-250 Truck Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 1993 Dodge W-250 Extra Cab Cummins Diesel Truck (ARV $45,000; Winner May Elect a Cash Alternative of 1/3 ARV); US, 18+ (Void NY, RI & MN; Free Daily AMOE, No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://blk-spr.com/pages/amoe",
    hot: true,
    added: "2026-11-25",
  },
  {
    id: 675,
    title: "One Country “Ozark Cabin” Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Custom-Built Ozark Cabin on ~40.5 Acres of Ranch Land on Osage Creek (ARV $2,000,000) OR $1,500,000 Cash Alternative Paid in Monthly Installments; 50 US + DC, 18+ (Void FL, NY, MI, LA, PR; Free Mail-in AMOE, No Purchase Necessary)",
    frequency: "Enter Monthly",
    ends: "2027-12-31",
    url: "https://onecountry.com/pages/your-chance-to-win-this-ultimate-ozark-cabin-or-1-500-000-in-cash",
    hot: true,
    added: "2026-11-25",
  },
  {
    id: 676,
    title: "Tuner Cult TCG100 — 2019 Porsche GT3-RS Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2019 Porsche GT3-RS Weissach ($282,000) + $60,000 Cash OR $250,000 Cash Alternative (Total ARV $342,000); US + Canada (Excl. Quebec), 18+ (Free Mail-in AMOE, No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2026-12-06",
    url: "https://tunercult.com",
    hot: true,
    added: "2026-11-25",
  },
  {
    id: 677,
    title: "Vitalant “$10,000 Gift Card Shopping Giveaway”",
    type: "sweepstakes",
    prizes: "3 Winners: $10,000 Prepaid Gift Card of Choice Each (Total $30,000); US, 18+ (Entry by Donating Nov 1–30 or Free Non-Donor Entry by Phone; Limit 1/Day, 5 Total)",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://www.vitalant.org/shoppinggiveaway",
    hot: true,
    added: "2026-11-25",
  },
  {
    id: 678,
    title: "Jen Hatmaker “Joy to the Girls” Giftaway",
    type: "sweepstakes",
    prizes: "12 Daily Drawings Dec 1–12, 2026: Book/Game/Speaker Bundles + $50–$100 Gift Cards ($195–$212 Each) + Grand Dec 12: KitchenAid Stand Mixer + 1-Year Book Club Membership (ARV $896; Total ARV $3,797); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-12",
    url: "https://jenhatmaker.com/giftguide",
    added: "2026-11-25",
  },

  {
    id: 680,
    title: "90+ Cellars “Ciao Chianti Wine Trip” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 2-Night Trip to Chianti, Italy — 2 Nights at Castello di Querceto, Winery Tasting Tour + Dinner, Transportation to Winery + $500 AMEX Gift Card (ARV $5,000); US, 21+ (Follow @90pluscellars on Instagram; Up to 10 Bonus Entries via Friend Tags)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.ninetypluscellars.com/ciaochianti",
    added: "2026-11-26",
  },
  {
    id: 681,
    title: "Tissot “Buzzer Beater” Sweepstakes",
    type: "sweepstakes",
    prizes: "22 Winners: (2) Grand: Trip for 2 to a 2027 NBA Playoffs or WNBA Finals Game — Round-Trip Airfare, 3 Hotel Nights, 2 Game Tickets, $500 Food/Transport Voucher + Tissot Watch (ARV $4,000 Each) + (20) First: Tissot Watch + Signed NBA Memorabilia (ARV up to $600 Each; Total ARV $20,000); 50 US + DC, 18+ (Bonus Entry Within 24 Hours of a Buzzer Beater)",
    frequency: "Enter Once",
    ends: "2027-09-12",
    url: "https://cloud.communication.tissotwatches.com/buzzer-beater",
    hot: true,
    added: "2026-11-26",
  },
  {
    id: 682,
    title: "Supercuts “Holiday Challenge” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $400 Supercuts Gift Card Each — Free Haircuts for a Year (Total ARV $4,000); 50 US + DC + Canada (Excl. QC), 18+ (Free Email AMOE to sweepstakes@regiscorp.com; 3 Salon Visits Also Enter)",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.supercuts.com/holiday",
    added: "2026-11-26",
  },
  {
    id: 683,
    title: "Mercury Marine “VIP Experience at 2027 Bassmaster Classic” Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Trip for 2 to the 2027 Bassmaster Classic in Greenville, SC (Mar 19–21, 2027) — Round-Trip Airfare, 3 Hotel Nights, VIP Expo/Launch/Weigh-In Passes, Food & Drink Allowance, $1,000 Visa Gift Card + $500 Mercury Apparel (ARV $4,300); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.mercurymarine.com/us/en/promotions/enter-now",
    added: "2026-11-26",
  },
  {
    id: 684,
    title: "Regent Seven Seas Cruises & NBCU Today Show “Holiday House” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 10-Night Caribbean & Panama Cruise for 2 Aboard Seven Seas Prestige — Deluxe Veranda Suite, All-Inclusive, Sailing Nov 27–Dec 7, 2027 from Miami (ARV $20,698; Airfare Not Included); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-27",
    url: "https://www.rssc.com/Holiday",
    hot: true,
    added: "2026-11-26",
  },
  {
    id: 685,
    title: "Cricket Wireless “Value Hub Holiday” Sweepstakes",
    type: "sweepstakes",
    prizes: "13,380 Winners: (3,000) $500 TLC Travel Credits, (10) New Phone + 1 Year Cricket Service ($1,550 Each), (100) Home Internet Gateway + 6 Months Service ($320 Each), (270) Linens & Hutch Blankets ($89 Each) + (10,000) $15 Fandango Codes (Total ARV $1,721,530); 50 US + DC, Age of Majority (No Cricket Service Required)",
    frequency: "Enter Once",
    ends: "2026-12-06",
    url: "https://www.cricketsweepstakes.com/vhh",
    hot: true,
    added: "2026-11-26",
  },
  {
    id: 686,
    title: "Kraft Music “Kawai ES60 Digital Piano” Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Kawai ES60 Digital Piano — 88 Weighted Keys, 17 Sounds + Pedal (ARV $449); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-02",
    url: "https://kraftmusic.com/pages/kawai-es60-digital-piano-giveaway",
    added: "2026-11-26",
  },


  {
    id: 690,
    title: "DeFranco Million Sweepstakes",
    type: "sweepstakes",
    prizes: "40 Winners: $25,000 Cash Each (Total ARV $1,000,000; 10 Winners Per Drawing, Non-Winning Entries Roll Over); 50 US + DC, 18+ (1 Online Entry Per Person + Optional Social Bonus Entries)",
    frequency: "Enter Once",
    ends: "2027-02-13",
    url: "https://www.defrancomillion.com",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 691,
    title: "Kohl’s Black Friday Sweepstakes",
    type: "sweepstakes",
    prizes: "1,625 Winners: (10) $10,000 Shopping Spree Paid by Check Each + (15) North Kohl’s Prize Packs (ARV up to $750 Each) + (1,600) Kohl’s eGift Cards $25–$200 (Total ARV up to $200,000); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.kohlsblackfriday.com",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 692,
    title: "Apartments.com “Free Rent for a Year” Sweepstakes",
    type: "sweepstakes",
    prizes: "8 Winners (1 Per Weekly Entry Period): $60,000 Cash Each, Paid by ACH or Check (Total ARV $480,000); 50 US + DC, 18+ (Must Be Currently Renting or Actively Looking for a Rental; Entries Do Not Roll Over Between Periods)",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://www.apartments.com/",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 693,
    title: "JTV “Greatest Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 9-Day/8-Night Trip for 2 to Paris, France — Round-Trip Airfare, 1 Hotel Night in Paris, 7-Night Viking River Cruise Aboard the Viking Fjorgyn (Apr 25–May 2, 2027) + $825 Spending Money (ARV $17,900); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.jtv.com/sweepstakes",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 694,
    title: "Cinemark “Ebenezer One Million Pennies” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: “One Million Pennies” Awarded as a $10,000 Check (ARV $10,000); 50 US + DC, 18+ (Free Cinemark Movie Rewards Account Required — Free Movie Fan Tier, Not Paid Movie Club; Free Mail-In AMOE Available)",
    frequency: "Enter Once",
    ends: "2026-12-06",
    url: "https://www.cinemark.com/ebenezerpenniesloyaltysweepstakes",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 695,
    title: "Sears Home Services “Holiday Home Rescue” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $4,500 Cash Awarded by Check (ARV $4,500); 48 Contiguous US + DC, 18+ (19+ AL/NE, 21+ MS; Free Shop Your Way Account Required; Up to 5 One-Time Bonus Entries for Listing Major Appliances)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.searsprotect.com/holiday-sweepstakes",
    added: "2026-11-27",
  },
  {
    id: 696,
    title: "Beaches Resorts “Elf On The Shelf” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4-Day/3-Night All-Inclusive Family Vacation for 2 Adults + 2 Children (15 & Under) at Beaches Negril or Beaches Turks and Caicos (ARV $4,782; Airfare Not Included); US + Canada, 18+",
    frequency: "Enter Once",
    ends: "2026-12-25",
    url: "https://www.beaches.com/shelf-to-shore-sweepstakes",
    added: "2026-11-27",
  },
  {
    id: 697,
    title: "BMP Tuning Holiday Giveaway",
    type: "sweepstakes",
    prizes: "13 Winners: (12) Daily Winners Receive 1 Random Prize Each — GTA VI for PS5 ($79.99), Pokémon Elite Trainer Box ($55), Graded Pokémon Card ($95), Pokémon Blister Pack ($15), Booster Pack ($5) or $100 BMP Gift Card + (1) 034Motorsport Stage 1 Tune + Cable (Up to $1,000; Max Total ARV $2,200); 50 US + DC, 18+ (Free Email Entry; Entering Also Subscribes You to BMP Marketing Emails)",
    frequency: "Enter Once",
    ends: "2026-11-30",
    url: "https://www.bmptuning.com/pages/holiday-giveaway",
    added: "2026-11-27",
  },

  {
    id: 701,
    title: "Universal \u201cSense and Sensibility\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Prize Bundle \u2014 Framed Elinor Dashwood Portrait, Lola Blanket in Driftwood, Dashwood Journals, Film Tie-In Book + Digital Code Card (ARV $250); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-03",
    url: "https://cloud.email.universalpicturesathome.com/senseandsensibility_upheportal_sweeps_form",
    added: "2026-11-28",
  },
  {
    id: 702,
    title: "INSP \u201cTop 5 Trivia\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: $200 Visa Gift Cards Each (1 Per Weekly Entry Period; Total ARV $1,000); US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-18",
    url: "https://www.insp.com/games/trivia/gunsmoke-movie-trivia/?=homepage_hero",
    added: "2026-11-28",
  },
  {
    id: 703,
    title: "Real Simple \u201cThis Is Your Sign to Treat Yourself\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $2,500 Check (ARV $2,500); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-04",
    url: "https://www.realsimple.com/real-simple-this-is-your-sign-to-sweepstakes-12196911",
    added: "2026-11-28",
  },
  {
    id: 704,
    title: "Salem Media \u201cHershey Family Legacy Experience\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: Grand: 5-Day/4-Night Trip for 4 to Hershey, PA \u2014 Airfare (Up to $600/Person), 4 Hotel Nights, $600 Visa Card, Hersheypark/Chocolate World Experiences + 1-Year Angel Guild Premium Membership (ARV $8,500) + 3 First Prizes ($250 Angel Gift Card + Membership, ARV $490 Each) + 5 Second Prizes ($100 Angel Gift Card + Membership, ARV $316 Each; Total ARV $11,550); US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Daily",
    ends: "2026-12-13",
    url: "https://www.godtube.com/promotions/the-hershey-family-legacy-experience-sweepstakes.html",
    added: "2026-11-28",
  },
  {
    id: 705,
    title: "Salem Media \u201cChristmas Mortgage Miracle\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Check for the Lesser of $10,000 or One Year of Rent/Mortgage Payments (ARV Up to $10,000; Winner Must Show Proof of Rent/Mortgage Payments from Prior 3 Months); US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Daily",
    ends: "2026-12-21",
    url: "https://www.godtube.com/promotions/the-christmas-mortgage-miracle-sweepstakes.html",
    added: "2026-11-28",
  },
  {
    id: 706,
    title: "Candy Shop Cocoa \u201cHershey Movie\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "13 Weekly Winners: Hershey Movie Prize Packs \u2014 Candy Shop Cocoa Products, $50 Fandango Pass, 2 Branded Mugs, Hershey Candy + Movie Items (ARV $200 Each; Total ARV $2,600); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://woobox.com/wauzrj",
    added: "2026-11-28",
  },
  {
    id: 707,
    title: "Green Bay Packers \u201cSalute to Service\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: Grand: 4 Tickets to Buffalo vs. Green Bay (Dec 13, 2026), $250 Packers Pro Shop Gift Card, $250 Fleet Farm Gift Card + Salute to Service Merch Pack (ARV $1,472) + 4 Runner-Ups ($50 Pro Shop Gift Card + Hat, ARV $98.99 Each; Total ARV ~$1,868); 50 US + DC (Excl. FL, NY, NJ), 18+",
    frequency: "Enter Daily",
    ends: "2026-11-30",
    url: "https://experiences.wyng.com/redirect/?experience=6ada4cd04375d03b1f578944&media=Website",
    added: "2026-11-28",
  },
  {
    id: 708,
    title: "Fleet Farm \u201cSuper Suite\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: 8 Super Suite Packages (4 Game Tickets, $100 Fleet Farm + $100 Pro Shop + $100 1919 Kitchen Gift Cards, Autographed Football + Mini Helmet; ARV $1,672 Each) + 1 Grand Package (4 Suite Tickets, 4 VIP Sideline Passes, $250 Gift Cards \u00d73, Autographed Football + Mini Helmet; ARV $2,122); WI, MN, IA, MI, IL Only, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-20",
    url: "https://woobox.com/yicag9",
    added: "2026-11-28",
  },


  {
    id: 709,
    title: "Go Roam Supply Co \u201cGiveaway #10 \u2014 Sequoia + Tundra\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Toyota Sequoia Platinum + 2026 Toyota Tundra Platinum (both lifted on 35s) + $40,000 Cash (ARV $150,000; no cash alternative; winner flies to Provo, UT for pickup); US + Canada, 18+ (Free mail-in AMOE; purchase entries also available)",
    frequency: "Enter Once",
    ends: "2026-12-04",
    url: "https://www.goroamsupply.com/pages/giveaway",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 710,
    title: "Gas Monkey Garage \u201cGMG #34 \u2014 2026 Cadillac CT5-V Blackwing\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 2026 Cadillac CT5-V Blackwing + Trip for Winner + 2 Guests to Richard Rawlings\u2019 Personal Garage in Dallas (ARV $118,000; $39,333.33 cash alternative); 48 Contiguous US + DC, 18+ (19+ AL/NE, 21+ MS) + Canada (Excl. QC) (Free mail-in AMOE, 256 entries/postcard)",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://www.gasmonkeygarage.com",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 711,
    title: "Driving for Good \u201c2026 Jeep Wrangler + WaveRunner + $10,000\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Jeep Wrangler Sport 4x4 + 2026 Yamaha VX Deluxe WaveRunner with Trailer + $10,000 Cash (ARV ~$82,000; full prize requires $250,000 in donations raised, otherwise winner gets 25% of donation proceeds); US, 18+ (Excl. WA) (Free AMOE mailer, 18 entries per mailer; benefits Boys & Girls Clubs of Northeast Texas / Grace Clinic)",
    frequency: "Enter Once",
    ends: "2027-03-23",
    url: "https://www.drivingforgood.org",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 712,
    title: "DRC Media \u201cDRC7 Jeep Gladiator\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 2026 Jeep Gladiator + $5,000 Cash/Check (ARV $75,000); USA, 18+ (Valid US Driver\u2019s License Required; Free mail-in AMOE, 50 entries per card)",
    frequency: "Enter Once",
    ends: "2027-05-01",
    url: "https://www.dirtroadcredmedia.com",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 713,
    title: "Allrecipes \u201cSugar Spice and $25K Nice\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $25,000 Cash (ARV $25,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.allrecipes.com",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 714,
    title: "ForeverWick Candle \u201c2026 Diamond\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 1 Diamond Chosen by Sponsor (ARV up to $25,000); 50 US + DC (Excl. NY, FL), 18+ (19+ AL/NE, 21+ MS) + Canada (Excl. QC) (Free daily AMOE request form, 10 entries each)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://foreverwickcandle.com/pages/st-foreverwick-2026",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 715,
    title: "Beaches Resorts \u201cShelf to Shore\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night All-Inclusive Vacation for 2 Adults + 2 Children (15 and under) at Beaches Negril or Beaches Turks and Caicos \u2014 Airfare NOT Included (ARV $4,782); US + DC + Canada, 18+",
    frequency: "Enter Once",
    ends: "2026-12-25",
    url: "https://www.beaches.com/shelf-to-shore-sweepstakes",
    added: "2026-11-29",
  },


  {
    id: 719,
    title: "YoungLA \u201c1 Million Dollar\u201d Black Friday Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,000,000 Cash (Paid as Four $250,000 ACH Transfers; ARV $1,000,000); 50 US + DC + Canada, France, Germany, Mexico, UK, 18+ (19+ in 7 Canadian Provinces/Territories; Must Follow @YoungLA on Instagram; Limit 10 Entries Total \u2014 Purchase $100 = 1 Entry or Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2026-12-01",
    url: "https://www.youngla.com/pages/1m-official-rules",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 720,
    title: "Simon Feastables \u201c$10K Dash\u201d Contest",
    type: "sweepstakes",
    prizes: "Judged Essay Contest (50 Words or Less): Grand: $10,000 Shopping Spree (25 Minutes at a Simon Mall) + Trip for 2 + $500 Spending Money + Feastables Package + $2,000 Tax Assistance (ARV $17,602) + 3 Runner-Ups: $1,000 Prepaid Cards Each (Total ARV $20,602); 50 US + DC, 18+ (Trip Dec 13\u201323, 2026)",
    frequency: "Enter Once",
    ends: "2026-12-03",
    url: "https://feastables10kdash.splashthat.com/",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 721,
    title: "Fair Lane Estate \u201c2026 Ford Mustang Dark Horse + $10,000 Cash\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Oxford White 2026 Ford Mustang Dark Horse Coupe + $10,000 Cash (Total ARV $79,705); 18+ (Excl. WA; Free Mail-in AMOE: 18 Entries per Mailer; Donations Earn Entries)",
    frequency: "Enter Once",
    ends: "2026-12-17",
    url: "https://www.tapkat.org/fair-lane-home-of-clara-and-henry-ford/m9mQX9",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 722,
    title: "Camping World \u201cWin a New RV\u201d Giveaway 2026",
    type: "sweepstakes",
    prizes: "4 Winners (1 per Quarterly Period): 2026 Keystone Coleman 13B Travel Trailer Each (MSRP $10,399 Each; Total ARV $41,596); 48 Contiguous US + DC, 18+ (Valid Driver's License; Final Drawing Jan 3, 2027)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://go.campingworld.com/2026-cw-giveaway",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 723,
    title: "Disney Vacation Club \u201cTwice the Magical Tomorrows\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner (+ up to 3 Guests): Aulani Hawaii Vacation Package (ARV $10,965) + Disneyland Vacation Package with 4-Day Park Hopper Tickets (ARV $8,840) (Total ARV $19,805); 50 US + DC, 18+ (1 Entry per Person + up to 15 Bonus Entries for Watching Videos; No DVC Membership Required)",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://dvcsweeps.com/DVCFallSweeps",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 724,
    title: "P&G brandSAVER \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 4-Day/3-Night Trip to Super Bowl LXI (Feb 14, 2027, Inglewood, CA) \u2014 Round-Trip Airfare, 3 Hotel Nights, 2 Game Tickets, $400 Spending Money + $4,500 Tax Check (ARV $17,900); 50 US + DC, 18+ (Free brandSAVER Account \u2014 25 Points per Entry \u2014 or Free Email AMOE)",
    frequency: "Enter Once",
    ends: "2027-01-19",
    url: "https://pgbrandsaver.com",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 725,
    title: "Great Day Improvements \u201c$100,000 Home Makeover\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $100,000 in Home Improvement Products & Services (Windows, Sunrooms, Siding, Doors, Gutters, Roofing, Bathroom Upgrades incl. Labor & Installation; No Cash Alternative; ARV $100,000); US + DC (Excl. CA, FL), 18+ (Must Live in a Sponsor Service Area; 1 Entry per Person)",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://championwindow.com/contest",
    hot: true,
    added: "2026-11-30",
  },
];


function daysLeft(dateStr: string) {
  const end = new Date(dateStr + "T23:59:59");
  const diff = end.getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function isNew(added: string) {
  const diff = Date.now() - new Date(added + "T00:00:00").getTime();
  return diff < 3 * 24 * 60 * 60 * 1000;
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

const FILTERS = ["All", "Instant Win Games", "Sweepstakes"] as const;

export default function Home() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");

  const allSweeps = SWEEPSTAKES.filter((s) => daysLeft(s.ends) >= 0);

  const filtered = allSweeps.filter((s) => {
    const matchFilter =
      filter === "All" ||
      (filter === "Instant Win Games" && s.type === "instant") ||
      (filter === "Sweepstakes" && s.type === "sweepstakes");
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const instantWins = filtered
    .filter((s) => s.type === "instant")
    .sort((a, b) => a.ends.localeCompare(b.ends));
  const sweeps = filtered
    .filter((s) => s.type === "sweepstakes")
    .sort((a, b) => a.ends.localeCompare(b.ends));

  const inputStyle: React.CSSProperties = {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    background: "#fff",
    color: "#0f172a",
    fontSize: "0.95rem",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  function renderListing(s: Listing) {
    const left = daysLeft(s.ends);
    return (
      <li
        key={s.id}
        id={`sweep-${s.id}`}
        style={{
          listStyle: "none",
          padding: "16px 0",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "#1d4ed8",
              textDecoration: "none",
            }}
          >
            {s.title}
          </a>{" "}
          <a
            href={`#sweep-${s.id}`}
            title="Link directly to this sweepstakes"
            style={{
              fontSize: "0.8rem",
              color: "#94a3b8",
              textDecoration: "none",
              marginLeft: "4px",
            }}
          >
            &#128279;
          </a>{" "}
          {s.hot && (
            <span
              style={{
                background: "#dc2626",
                color: "#fff",
                fontSize: "0.7rem",
                fontWeight: 800,
                padding: "2px 8px",
                borderRadius: "4px",
                marginLeft: "6px",
                whiteSpace: "nowrap",
              }}
            >
              HOT!
            </span>
          )}
          {isNew(s.added) && (
            <span
              style={{
                background: "#16a34a",
                color: "#fff",
                fontSize: "0.7rem",
                fontWeight: 800,
                padding: "2px 8px",
                borderRadius: "4px",
                marginLeft: "6px",
                whiteSpace: "nowrap",
              }}
            >
              NEW
            </span>
          )}
          <div style={{ color: "#475569", fontSize: "0.9rem", marginTop: "6px" }}>
            Prizes: {s.prizes} | {s.frequency} | Ends {formatDate(s.ends)} (
            {left === 0 ? "ends today" : `${left} day${left === 1 ? "" : "s"} left`})
          </div>
        </div>
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#1d4ed8",
            color: "#fff",
            fontWeight: 700,
            fontSize: "0.9rem",
            padding: "10px 22px",
            borderRadius: "8px",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Enter Now
        </a>
      </li>
    );
  }

  function renderSection(title: string, items: Listing[]) {
    if (items.length === 0) return null;
    return (
      <section style={{ marginTop: "32px" }}>
        <h2
          style={{
            fontSize: "1.4rem",
            fontWeight: 800,
            color: "#0f172a",
            borderBottom: "3px solid #1d4ed8",
            paddingBottom: "8px",
            marginBottom: "8px",
          }}
        >
          {title}
        </h2>
        <p style={{ color: "#64748b", fontSize: "0.85rem", margin: "0 0 8px" }}>
          Filter: Showing <strong>{items.length}</strong> active
        </p>
        <ul style={{ margin: 0, padding: 0 }}>{items.map(renderListing)}</ul>
      </section>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          background: "#0f172a",
          color: "#fff",
          padding: "18px 24px",
        }}
      >
        <div style={{ fontSize: "1.5rem", fontWeight: 900 }}>
          Sweepstakes <span style={{ color: "#60a5fa" }}>Central</span>
        </div>
        <div style={{ fontSize: "0.78rem", color: "#94a3b8" }}>
          Updated Daily &middot; Free to Enter &middot; No Purchase Necessary
        </div>
      </header>

      {/* INTRO */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 24px 48px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 900, margin: "0 0 12px" }}>
          Sweepstakes &amp; Instant Win Games
        </h1>
        <p style={{ color: "#475569", lineHeight: 1.7, margin: "0 0 12px" }}>
          Sweepstakes Central tracks active sweepstakes and instant win games, updated
          daily. Enter to win cash prizes, gift cards, vacations, electronics, and more
          — all free to enter with no purchase necessary. From daily entry sweepstakes
          to one-time instant win games where you find out immediately if you&apos;ve won,
          every listing links straight to the official sponsor entry page.
        </p>
        <p style={{ color: "#475569", margin: "0 0 20px", fontSize: "0.95rem" }}>
          Bookmark this page and check back daily — new sweepstakes are added regularly!{" "}
          <span
            style={{
              background: "#16a34a",
              color: "#fff",
              fontSize: "0.7rem",
              fontWeight: 800,
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            NEW
          </span>{" "}
          = Added in the last 3 days{" "}
          <span
            style={{
              background: "#dc2626",
              color: "#fff",
              fontSize: "0.7rem",
              fontWeight: 800,
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            HOT!
          </span>{" "}
          = Must-Enter!
        </p>
        <p style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0 0 20px" }}>
          Currently <span style={{ color: "#1d4ed8" }}>{allSweeps.length}</span> active
          giveaways!
        </p>

        {/* SEARCH + FILTER */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sweepstakes..."
            style={{ ...inputStyle, maxWidth: "340px" }}
          />
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "8px 18px",
                borderRadius: "100px",
                border: `1px solid ${filter === f ? "#1d4ed8" : "#cbd5e1"}`,
                background: filter === f ? "#1d4ed8" : "#fff",
                color: filter === f ? "#fff" : "#475569",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "0.85rem",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ color: "#64748b", marginTop: "32px" }}>
            No sweepstakes found. Try a different search or filter.
          </p>
        )}

        {renderSection("Instant Win Games", instantWins)}
        {renderSection("Sweepstakes", sweeps)}

        {/* TIPS & GUIDES */}
        <section style={{ marginTop: "40px" }}>
          <h2
            style={{
              fontSize: "1.4rem",
              fontWeight: 800,
              color: "#0f172a",
              borderBottom: "3px solid #1d4ed8",
              paddingBottom: "8px",
              marginBottom: "8px",
            }}
          >
            Sweepstakes Tips &amp; Guides
          </h2>
          <p style={{ color: "#64748b", fontSize: "0.9rem", margin: "0 0 12px" }}>
            New to sweepstakes? Learn how to enter smarter, avoid scams, and
            understand what happens when you win.
          </p>
          <ul style={{ margin: 0, padding: 0 }}>
            {POSTS.map((p) => (
              <li key={p.slug} style={{ listStyle: "none", marginBottom: "10px" }}>
                <a
                  href={`/blog/${p.slug}`}
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#1d4ed8",
                    textDecoration: "none",
                  }}
                >
                  {p.title}
                </a>
                <div style={{ color: "#94a3b8", fontSize: "0.8rem" }}>{p.date}</div>
              </li>
            ))}
          </ul>
        </section>

        <p style={{ color: "#94a3b8", fontSize: "0.8rem", marginTop: "40px", lineHeight: 1.6 }}>
          Listings last verified November 30, 2026. Always check the official rules on
          the sponsor&apos;s page before entering. Sweepstakes Central is not affiliated
          with the sponsors listed.
        </p>
      </main>

      <Comments />

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "28px 24px",
          borderTop: "1px solid #e2e8f0",
          color: "#94a3b8",
          fontSize: "0.8rem",
          background: "#fff",
        }}
      >
        <p style={{ margin: "0 0 8px" }}>
          &copy; 2026 Sweepstakes Central &middot; Updated Daily &middot; Free to Enter
        </p>
        <p style={{ margin: 0 }}>
          <a href="/blog" style={{ color: "#64748b", marginRight: "16px" }}>
            Tips & Guides
          </a>
          <a href="/about" style={{ color: "#64748b", marginRight: "16px" }}>
            About
          </a>
          <a href="/privacy" style={{ color: "#64748b", marginRight: "16px" }}>
            Privacy Policy
          </a>
          <a href="/terms" style={{ color: "#64748b", marginRight: "16px" }}>
            Terms
          </a>
          <a href="/affiliate-disclosure" style={{ color: "#64748b", marginRight: "16px" }}>
            Affiliate Disclosure
          </a>
          <a href="/contact" style={{ color: "#64748b" }}>
            Contact
          </a>
        </p>
      </footer>
    </div>
  );
}
