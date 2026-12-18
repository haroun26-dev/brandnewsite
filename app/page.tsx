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

// Listings verified December 18, 2026. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
const SWEEPSTAKES: Listing[] = [
// Listings verified December 18, 2026. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
  // ---- Instant Win Games ----

  {
    id: 953,
    title: "GNP \u201cHoliday Game 2026\u201d Instant Win Game",
    type: "instant",
    prizes: "2,635 Instant Winners (85/Day): 1,550 \u00d7 $100 + 775 \u00d7 $250 + 310 \u00d7 $500 Digital Choice Prepaid Mastercards (Total ARV $503,750); 50 US + DC Excl. MA/MI, Nicotine Consumers 21+ (Free Grizzly Account Required)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.grizzlynicotinepouches.com",
    hot: true,
    added: "2026-12-18",
  },

  {
    id: 939,
    title: "Coca-Cola \u201cAMC Theatres\u201d Instant Win Game",
    type: "instant",
    prizes: "65 Winners: 60 Instant Plush/YouTooz Prizes (ARV $30 Each) + 5 Sweepstakes: AMC Theatres Gift Cards Totaling $1,050 Each — Movie Tickets for a Year (Total ARV $7,050); 50 US + DC, 13+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.coca-cola.com/us/en/offerings/coca-cola-app",
    added: "2026-12-17",
  },

  {
    id: 924,
    title: "Synchrony Bank \u201cReal Rewards Wrapped in Wins\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "229 Winners: Grand: $20,000 Check + 3 \u00d7 $5,000 Checks + 225 Instant: American Eagle eGift Cards ($25\u2013$100; Total ARV $46,250); 50 US + DC & Territories, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.wrappedinwinssweeps.com",
    hot: true,
    added: "2026-12-16",
  },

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
    title: "Coca-Cola “2026 Holiday” Instant Win Game",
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
    id: 718,
    title: "Sudocrem \u201cScan & Win\u201d Canada Instant Win Game",
    type: "instant",
    prizes: "248 Instant Winners: 100 \u00d7 $25 Amazon.ca Gift Cards, 100 \u00d7 Sudocrem Kits (ARV $63 CAD Each), 24 \u00d7 $100 Aleva Naturals Gift Cards + 24 \u00d7 $100 Manatomy Gift Cards (Instant ARV CAD $13,600; Total Campaign ARV CAD $25,192.68 incl. 88 Drawing Prizes); Canada Only, Age of Majority (Free Account; Plays Earned via Receipt Upload, Max 5/Day, or Free Mail-in; Skill-Testing Question Required)",
    frequency: "Enter Daily",
    ends: "2027-09-30",
    url: "https://www.sudocremscanandwin.ca/",
    added: "2026-11-30",
  },

  {
    id: 736,
    title: "Nutella “Fill Your Playbook” Instant Win Game",
    type: "instant",
    prizes: "1,601 Winners: 1 Grand Prize — 5-Day/4-Night European Trip for 4 incl. Airfare, Hotel + $3,000 Check (ARV $25,000) + 1,600 Instant Prizes: 80 Football Helmet Snack Bowls ($100), 64 Loungefly Backpacks ($80), 160 Stadium Blankets ($65), 160 Hats ($40), 480 T-Shirts ($20), 656 Plushie Key Chains ($12) (Total ARV $72,392); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-03-31",
    url: "https://www.nutellaplaybook.com/",
    hot: true,
    added: "2026-12-01",
  },

  {
    id: 737,
    title: "Burger King “Snoopy’s Holiday Hangout” Instant Win Game",
    type: "instant",
    prizes: "Daily Play: Free Food Item — Whopper Jr., Hershey’s Sundae Pie, Soft Serve, Cheeseburger, Any-Size Drink or 4-Pc Chicken Nuggets (with $3 Purchase) or 10–50 Royal Perks Crowns; 48 Contiguous US + DC, 18+ (19+ AL/NE), Royal Perks Members",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.bk.com",
    added: "2026-12-01",
  },


  {
    id: 739,
    title: "Circle K “31 Days of Circle K” Instant Win Game",
    type: "instant",
    prizes: "583,476 Winners: Grand: $25,000 Cash + 5 Weekly $5,000 Cash Prizes + 583,470 Instant Prizes incl. 5,000 × $10 Circle K Gift Cards, 10,000 Free Car Washes, Free Coffee, Polar Pop, Roller Grill Items, Snacks + More (Total ARV $1,340,421.41); 50 US + DC (Excl. RI), 18+ (Free Circle K App/Inner Circle or Free Online AMOE)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://win.circlek.com/",
    hot: true,
    added: "2026-12-02",
  },

  {
    id: 740,
    title: "Grizzly Nicotine Pouches “Holiday 2026” Instant Win Game",
    type: "instant",
    prizes: "2,635 Instant Winners: 85 Per Day — 50 × $100, 25 × $250 + 10 × $500 Digital Choice Prepaid Mastercards (Total ARV $503,750); 50 US + DC (Excl. MA, MI), Nicotine Consumers 21+ (Free Registered Account)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.grizzlynicotinepouches.com/?resource=%2Fsecure%2Fpromotions%2Fholiday-promo.html",
    hot: true,
    added: "2026-12-02",
  },

  {
    id: 741,
    title: "Kinder Bueno “Yes Bueno” Sweepstakes and Instant Win Game",
    type: "instant",
    prizes: "3,509 Winners: Grand: $50,000 Certified Bank Check + 3,508 Instant Prizes incl. 13 Fan Cave Packages (70-Inch TV, Soundbar, LED Sign, Hoodie; ARV $2,865 Each), 2,000 × $50 Fanatics Gift Cards, Water Bottles, Sweatshirts, Slippers, Totes + T-Shirts (Total ARV $246,395); 50 US + DC + PR, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.kinder.com/us/en/xp/game-day-sweeps/",
    hot: true,
    added: "2026-12-02",
  },

  {
    id: 753,
    title: "Smoothie King \u201cHealthy Habits Holidays Giveaway Game\u201d Instant Win Game",
    type: "instant",
    prizes: "Grand: $25,000 Cash + Instant Reveal Prizes incl. 100,000 \u00d7 $2 Healthy Rewards, 75,000 Free Flat Breads ($5.99 Each), 50,000 Free 20 oz Holiday Smoothies ($6.89 Each), $2 Smoothie Bowl Rewards + Golden Tickets (Total ARV $1,493,250 per Official Rules); 50 US + DC, 18+ (Free Healthy Rewards Membership; Free AMOE Form + Mail-in Postcard)",
    frequency: "Enter Daily",
    ends: "2026-12-26",
    url: "https://games.partech.com/direct/healthy-habit-holiday-amoe-step-1",
    hot: true,
    added: "2026-12-03",
  },

  {
    id: 754,
    title: "Game Show Network \u201c25 Days of Christmas\u201d Instant Win Game",
    type: "instant",
    prizes: "250 Winners: 25 \u00d7 $100 Gift Cards, 25 \u00d7 $50 Gift Cards, 100 \u00d7 $25 Gift Cards + 100 \u00d7 Prevagen Extra Strength Capsules (ARV $59.95 Each) (Total ARV $12,245); 50 US + DC, Age of Majority (Limit 1 Prize/Person)",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://www.gameshownetwork.com/25daysofchristmas",
    added: "2026-12-03",
  },


  {
    id: 757,
    title: "Nolinor Aviation \u201c2026 Advent Calendar\u201d Instant Win Game",
    type: "instant",
    prizes: "25 Winners: 24 Daily Prizes \u2014 1 Nolinor Boutique Item Per Day, Dec 1\u201324 + Grand Prize: Boeing 737-200 Scale Model (Drawing Jan 4, 2027); Age of Majority (Free Boarding Pass Signup)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://nolinor.com/en/contest/",
    added: "2026-12-03",
  },





  {
    id: 777,
    title: "LD \u201cEvery Day Counts\u201d Sweepstakes and Instant Win Game",
    type: "instant",
    prizes: "3,950 Instant Winners: 565 \u00d7 $50 Amazon E-Gift Cards + 565 \u00d7 $50 Starbucks E-Gift Cards + 565 \u00d7 $50 Walmart E-Gift Cards + 2,255 \u00d7 100 LD Reward Points (ARV $0.4488 Each) + 1 Grand Prize $10,000 Check; US + DC Excl. MA, MI, NY, NJ, VA, 21+ (LD Account; Free AMOE Link on Entry Page; Max 25 Plays)",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://rewards.ldcigarettes.com/enter-and-win/every-day-counts",
    hot: true,
    added: "2026-12-05",
  },

  {
    id: 778,
    title: "Raising Cane\u2019s Caniac Elf on the Shelf Holiday Instant Win Game",
    type: "instant",
    prizes: "2,210 Winners (Total ARV $5,065): 25 Elf Plush Cane Boy + 25 Elf Plush Cane Girl ($15 Each), 100 Elf Plush Throw Blankets ($25 Each), 60 Elf Plush Ornaments ($10 Each), 500 FREE Sauce Codes + 500 FREE Toast + 500 FREE Drink + 500 FREE Fries (Mobile Pickup Only); US Incl. Territories, 13+ (Free Caniac Club Membership/Game Code Required; Limit 1 Prize/Person)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.raisingcanes.com/holiday/",
    added: "2026-12-05",
  },

  {
    id: 790,
    title: "Dos Equis “Holiday Gifts” Instant Win Promotion",
    type: "instant",
    prizes: "61 Instant Winners: $100 e-Gift Card Each from Sponsor-Designated Provider (Total ARV $6,100); 50 US + DC, 21+ (Register Once, Then Log In to Play Daily; Ends Early if All Prizes Awarded; Limit 1 Prize/Person or Household)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.dosequis.com/en-us/xx-sweepstakes/holidaygifts2026/?",
    added: "2026-12-06",
  },


  {
    id: 792,
    title: "Peligroso Tequila “Scratch the Serpent” Instant Win Game",
    type: "instant",
    prizes: "Instant Winners: Custom Sneakers OR $150 Adventure Gift Card (Winner Counts/ARV in Official Rules on Sponsor Site); TEXAS ONLY, 21+, Texas ZIP Required at Registration",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://peligrosotequilasweepstakes.com/",
    added: "2026-12-06",
  },


  {
    id: 802,
    title: "Altos / Jameson / Malibu “Fiestas Nuestras” Instant Win Sweepstakes",
    type: "instant",
    prizes: "180 Winners: Wooden Tray + Set of 3 Holiday Candles — 1 Altos, 1 Jameson, 1 Malibu (ARV $40 Each; Total ARV $7,200); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.fiestasnuestras.com",
    added: "2026-12-07",
  },

  {
    id: 803,
    title: "3 Floyds Dark Lord Day Instant Win Promotion",
    type: "instant",
    prizes: "400 Winners: 100 × Two Tickets to 2027 Dark Lord Festival (ARV $400 Each) + 300 × 15% Off 3 Floyds Merchandise Discount Code; CO, CT, DC, IA, IL, IN, FL, GA, KY, MA, MD, MI, MN, MO, NC, ND, NE, NJ, NV, NY, OH, OR, PA, RI, TN, VA, WA + WI Only, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://airbaton.net/l/darklordday",
    added: "2026-12-07",
  },

  {
    id: 804,
    title: "Miller Lite Eagles Windbreaker Instant Win Game 2026",
    type: "instant",
    prizes: "100 Winners: Miller Lite x Eagles Windbreaker (ARV $75 Each); Pennsylvania Only, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.millerlite.com/FlyEagles",
    added: "2026-12-07",
  },



  {
    id: 815,
    title: "2026 AMC Theatres “pop’n play Holiday Experience” Instant Win Game",
    type: "instant",
    prizes: "60 Instant Winners: Coca-Cola Can/Polar Bear Plush + YouTooz Figures (ARV $30 Each) + 5 Sweepstakes Winners: $210 AMC Theatres Gift Card Each (Total ARV $2,850); 50 US + DC, 13+ (Free +one App; First Play via QR on Specially-Marked AMC Cup, Then 1 Play/Day in App; Free Mail-in AMOE)",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.coca-cola.com/us/en/legal/ar-holiday-cup-sweeps",
    added: "2026-12-08",
  },



  {
    id: 818,
    title: "POVNOMAD “Advent Calendar 2026” Instant Win Game",
    type: "instant",
    prizes: "Up to 444 Instant Winners: Travel eSIMs of 1 GB (250), 3 GB (79), 5 GB (56), 10 GB (28), 20 GB (28) + 50 GB (3, Dec 24 Only); 18+, Residents of 37 Countries Incl. USA (Free Daily Prize-Wheel Spin, No Purchase/App/Account; Email Confirmation Required)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://povnomad.com/en/advent-calendar/",
    added: "2026-12-08",
  },




  {
    id: 851,
    title: "Leclerc Célébration Advent Calendar 2026 Contest (Canada)",
    type: "instant",
    prizes: "120 Instant Prizes (5/Day): Célébration Festive Cookie Box — 4 Cookie Packages + Christmas Ornament (CAD $37 Each) + Grand Prize: CAD $2,500 Prepaid Card (Total ARV ~CAD $6,940); Canada Only, Age of Majority (Skill-Testing Question to Claim)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://celebration.leclerc.ca/en",
    added: "2026-12-11",
  },


  {
    id: 865,
    title: "Steamy Kitchen \u201c$10 PayPal Merry Meals\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-03-12",
    url: "https://steamykitchen.com/256045-10-paypal-merry-meals-instant-win.html",
    added: "2026-12-12",
  },
  {
    id: 866,
    title: "Steamy Kitchen \u201c$10 PayPal Taste of the Holidays\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-03-05",
    url: "https://steamykitchen.com/256002-10-paypal-taste-of-the-holidays-instant-win.html",
    added: "2026-12-12",
  },


  {
    id: 879,
    title: "Dad Gang Co. \u201cGold Label Challenge \u2014 $5,000 Cash Giveaway\u201d Instant Win Game",
    type: "instant",
    prizes: "Grand: $5,000 Cash + 99 Second Prizes: Dad Gang Hat + T-Shirt (ARV $85 Each; Total ARV $13,415); US, 18+ (Free Mail-in Request for a Potential Golden-Label Hat, No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.dadgang.co/pages/cloudsweepstakes",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 880,
    title: "Azzip Pizza \u201cAdvent Calendar\u201d Instant Win Game",
    type: "instant",
    prizes: "478 Prizes (Total ARV $2,694.50): Free Mozzarella Bites, Free Little Zip, $25 Azzip eGift Cards (Dec 11), $50 eGift Cards (Dec 20), $20 Promo Codes (Dec 23); IN + KY Only, 18+ (Free Creator Rewards Account; Prizes Are Day-of Only)",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://play.azzippizza.com/advent",
    added: "2026-12-13",
  },
  {
    id: 881,
    title: "LightsOnline \u201cHoliday Spin to Win\u201d Instant Win Sweepstakes",
    type: "instant",
    prizes: "Instant Wheel Coupons: 5%, 15% or 25% Off at LightsOnline + Drawing: $1,000, $750 and $500 LightsOnline Gift Certificates (Drawing ARV $2,250); 48 Contiguous US + DC, 18+ (One Spin/Entry Total via Spin Pop-up on Sponsor Homepage)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.lightsonline.com",
    added: "2026-12-13",
  },


  {
    id: 894,
    title: "Real Rewards “Wrapped in Wins” Instant Win + Sweepstakes",
    type: "instant",
    prizes: "225 Instant Winners: American Eagle eGift Cards — 50 × $100, 75 × $50, 100 × $25 + Sweepstakes: Grand $20,000 Check, 3 × $5,000 Checks (Total ARV $46,250); 50 US + DC, 18+ (Free Registration, No Purchase Necessary; Mail-in AMOE Available)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.wrappedinwinssweeps.com/",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 895,
    title: "GolfN × Vice Golf “12 Days of Vicemas” Instant Win Game",
    type: "instant",
    prizes: "Instant Spin Prizes: Vice Drivers ($499 Each), Iron Sets ($570.75–$770.57 Each), Dozen Golf Balls ($43.99) + Gloves ($14.99; Total Vice-Prize ARV $8,897.21) + GolfN Points/Tickets; 50 US + DC, Age of Majority (Free GolfN App Account; NY + FL May Play but Cannot Win Vice Prizes)",
    frequency: "Enter Daily",
    ends: "2026-12-23",
    url: "https://account.golfn.com/assets/press-your-luck.html",
    added: "2026-12-14",
  },
  {
    id: 896,
    title: "Tommy’s Express “12 Days of TXmas” Instant Win Game",
    type: "instant",
    prizes: "Daily In-App Puzzle Prizes: Free Year of Unlimited Washing, Free Month, Free WORKS Wash, $5 Off + Grand Drawing: “Tommy’s for Life” Unlimited Car Washes; US, 18+ (Free App Account, No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://tommys-express.com/12days-of-txmas/",
    added: "2026-12-14",
  },


  {
    id: 910,
    title: "Newegg “Holiday Gift Arcade” Instant Win Game",
    type: "instant",
    prizes: "Up to 1,200 Winners: Newegg Promotional Gift Cards — 6 × $100, 60 × $50, 240 × $25, 300 × $10, 594 × $5 (Total ARV $15,570; Cards Expire 90 Days After Emailing); 50 US + DC, 18+ Excl. FL, NY, RI (Free Newegg Account, No Purchase Necessary; Dec 14–19 Only)",
    frequency: "Enter Daily",
    ends: "2026-12-19",
    url: "https://www.newegg.com/d/gift-idea",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 911,
    title: "Anheuser-Busch / Philadelphia Eagles “Recycle Rewards” Instant Win",
    type: "instant",
    prizes: "Instant Winners: Up to 11 Replica Eagles Jerseys, 1 per Entry Window (ARV $150 Each) + Grand Drawing: 2 Tickets to a 2027 Eagles Home Game (ARV $375); 50 US + DC, 21+ Excl. FL, NY, RI (Enter Only During Eagles Home-Game Windows, incl. Dec 19 + Dec 24, 2026; No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.rts.com/cycle-philadelphiaeagles-recycles/",
    added: "2026-12-15",
  },

// ---- Sweepstakes ----

  {
    id: 954,
    title: "Credit Karma \u201cSuperbloom\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners Share $125,000 Cash: 1 Grand $100,000 + 4 Platinum \u00d7 $5,000 + 5 Gold \u00d7 $1,000 (Check/EFT); US + DC Excl. FL/NY, 18+ (Free Weekly Email Entry or Financial Garden)",
    frequency: "Enter Weekly",
    ends: "2027-01-11",
    url: "https://www.creditkarma.com/lp/superbloom-sweepstakes",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 955,
    title: "Backcountry \u201cWinter Wonderland\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Night Snowpine Villa Stay near Deer Valley, UT for up to 12 ($51,000) + Cardiff Goat Skis, 2026/27 Mountain Collective Pass, BGA Cottonwoods Kit + $1,000 Travel Stipend (Total ARV $54,506.95); 50 US + DC Excl. NY/FL, 25+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.backcountry.com/campaign/the-goat-turns-30",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 956,
    title: "Cash App \u201cStreaks\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "19,012 Winners Across 2 Drawings: 2 \u00d7 $5,000 + 10 \u00d7 $1,000 + 19,000 \u00d7 $20 Cash (Total ARV $400,000); 50 US + DC Excl. NY/FL, 18+ (Free Entry Form, 1 per Drawing Window; $Cashtag Required)",
    frequency: "Enter Monthly",
    ends: "2027-01-24",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSeHB8U8IkuR7bUlvxeClrrY8eV2oVFLE5xaKCNtEYRQzhK2cQ/viewform",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 957,
    title: "Disney+ Perks \u201cSeason Sailing\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4-Night Disney Cruise Line Vacation Aboard Disney Believe for Winner + up to 3 Guests — Airfare, Pre-Cruise Hotel, Stateroom, Meals, Gratuities + $4,663.63 Tax Gross-Up (ARV $17,581.59); 50 US + DC, 18+ (Disney+/ESPN/Hulu Login or Free Mail-In)",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://perks.disneyplus.com",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 958,
    title: "SiriusXM \u201cTake Me to the 2027 CFP\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Las Vegas for 2027 CFP National Championship (Jan 25, 2027, Allegiant Stadium) — Airfare, 3 Hotel Nights, 2 Game Tickets + Hospitality (ARV $11,000); US/DC/PR, 21+",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.siriusxm.com/cfp2027",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 959,
    title: "Fortune\u2019s Ultimate Slots \u201cNew Year\u2019s\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: 46 Daily \u00d7 $2,027 Visa Gift Cards + 5 Task Prizes incl. iPhone 18 Pro 256GB ($1,199) & $1,500 Visa Gift Card (Total ARV $98,691); 50 US + DC & Canada Excl. Quebec, 21+ (Free Game Account or Email Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.fortunesultimateslots.com/sweepstakes/",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 960,
    title: "TGL Golf \u201cThe Clear Shot\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: Grand 3-Night Palm Beach Gardens, FL Trip for up to 4 (Feb 22\u201324, 2027) — Airfare, Amrit Ocean Resort, 4 TGL Match Tickets with Hospitality (ARV $14,000) + 5 Weekly TGL Prize Packs (Total ARV $15,600); 48 Contiguous US + DC, 18+",
    frequency: "Enter Weekly",
    ends: "2027-01-17",
    url: "https://tglgolf.com/engage/clear-shot-sweeps",
    added: "2026-12-18",
  },
  {
    id: 961,
    title: "Ariat Insider \u201c12 Days of Ariat\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners (1/Day): Grand Polaris Sportsman 600 Premium ATV (ARV $10,200) + Daily Prizes incl. Ariat Boots, $500 Shopping Spree, March Madness Tickets & YETI Gear; 50 US + DC, 18+ (Free Ariat Insider Account)",
    frequency: "Enter Daily",
    ends: "2026-12-22",
    url: "https://www.ariat.com/12-days-of-ariat",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 962,
    title: "Warren Miller \u201cNorth America Tour\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Semi-Private Powderbird Heli-Skiing for 3 + Mammut Outerwear Kits (ARV $13,666) + Deer Valley Trip for 2 (ARV $10,500) + $5,000 Crested Butte Travel Stipend (Total ARV $29,166); 49 US + DC Excl. HI & Canada Excl. Quebec, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://warrenmiller.com/sweepstakes",
    added: "2026-12-18",
  },
  {
    id: 963,
    title: "Disney+ Perks \u201cWWE Royal Rumble\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Day/2-Night Trip for 2 to Phoenix/Glendale, AZ (Feb 5\u20137, 2027) — Airfare, Hotel, 2 WWE Royal Rumble Tickets (Feb 6) + $100 Cash (ARV $3,900); 50 US + DC, 18+ (Disney+/ESPN/Hulu or Free Email Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://perks.disneyplus.com",
    added: "2026-12-18",
  },
  {
    id: 964,
    title: "Clos du Bois \u201cUS Open\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "27 Winners: Grand Trip for 2 to 2027 US Open Men\u2019s Singles Final in Flushing, NY — Airfare, 2 Hotel Nights, 2 Courtside Tickets (ARV $6,800) + 26 \u00d7 Clos du Bois/US Open Kits ($100 Each; Total ARV $9,600); US + DC Excl. UT, 21+",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://www.closdubois.com/2027-us-open-sweepstakes.html",
    added: "2026-12-18",
  },
  {
    id: 965,
    title: "Colorado PGA \u201cFree Golf for a Year\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 11 Twosome Certificates at Colorado Courses ($3,065) + GOLFTEC Custom-Fit Driver, Rangefinder Package, Vice Golf Balls, Maui Jim & TRUE Linkswear Gift Cards (Total ARV $5,160); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-15",
    url: "https://www.coloradopga.com/free-golf-2027",
    added: "2026-12-18",
  },
  {
    id: 966,
    title: "Pop Secret \u201cAssemble in NYC\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: Grand NYC Trip for 2 — Airfare, 3 Hotel Nights with Breakfast, Museum/Escape Game/Bus Tour Tickets & Dinner (ARV up to $4,995) + 50 \u00d7 Two $15 Fandango Codes (Total ARV $6,495); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://airbaton.net/l/popsecret-assemble-in-nyc",
    added: "2026-12-18",
  },
  {
    id: 967,
    title: "BuzzBallz \u201cSip & Send Holiday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "600 Winners: 5 Grand BuzzBallz Igloo-Style Pop-Up Tents ($999.99 Each) + 400 Holiday Ornaments + 195 Earmuffs (Total ARV $10,534); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://www.buzzballzholiday.com",
    added: "2026-12-18",
  },
  {
    id: 968,
    title: "Air1 \u201cThe Debt Before Christmas\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Digital Visa Gift Card (ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-20",
    url: "https://www.air1.com/experiences/the-debt-before-christmas-sweepstakes",
    added: "2026-12-18",
  },

  {
    id: 940,
    title: "The V Foundation \u201cVictory Challenge\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4 Tickets to Super Bowl LXI (Feb 14, 2027, SoFi Stadium) + 4 Disneyland 1-Day Park Hopper Tickets + 2 Hotel Rooms for 3 Nights + 4 ESPN Tailgate Tickets (ARV $34,200; Airfare Not Included); US, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://espnsweeps.v.org/",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 941,
    title: "Topgolf x Pepsi \u201cTarget Challenge\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Super Bowl LXI Package for 2 — 2 Tickets (Feb 14, 2027, SoFi Stadium) + $5,000 for Travel/Expenses (ARV $10,000); 50 US + DC, 18+ (Void PR/USVI/Territories)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.topgolf.com/pepsi",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 942,
    title: "COSEQUIN \u201cWestminster Dog Show\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: 2 Tickets to 2027 Westminster Dog Show Evening Judging (Feb 1\u20132, 2027) + $2,000 Travel/Accommodations/Meals Stipend (ARV $2,400 Each; Total ARV $4,800); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://contact.mynutramaxlabs.com/champions-trust-2027",
    added: "2026-12-17",
  },
  {
    id: 943,
    title: "Culver\u2019s \u201c12 Days of Culver\u2019s\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "60 Winners (5/Day): Culver\u2019s Holiday Sweater, Fuzzy Robe, Fry Beanie, Custard Pint Coolers, Camper Mug, Crewneck & More (Total ARV $1,542.75); Select States incl. NC, 18+ (19+ AL/NE)",
    frequency: "Enter Daily",
    ends: "2026-12-23",
    url: "https://www.culvers.com/12-days-sweepstakes",
    added: "2026-12-17",
  },
  {
    id: 944,
    title: "NBA All-Star Voting Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 6-Day/5-Night Trip for 2 to NBA All-Star 2027 in Phoenix, AZ (Feb 17\u201322, 2027) — Airfare, Hotel + 2 Tickets to Select All-Star Events incl. All-Star Game (ARV $12,000); 50 US + DC & Canada excl. Quebec, Age of Majority (Free NBA ID Required)",
    frequency: "Enter Daily",
    ends: "2027-01-19",
    url: "https://www.nba.com/vote",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 945,
    title: "PorkRinds.com \u201cIt\u2019s Crunch Time 2027\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand Winner: 12-Month Supply of Southern Recipe Pork Rinds + Choice of Trip for 2 to Pro Football Championship in Atlanta (ARV $39,170.03) OR $10,000 Cash + Rinds (ARV $10,395.28); 45 Contiguous US + DC, 21+ (Void AK/HI/FL/NY/RI)",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.porkrinds.com/pages/porkrindappreciationday",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 946,
    title: "Corona \u201cBaywatch\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: Corona/Baywatch Beach Bundle — Towel, Tote, Hoodie, Swimsuit, Windbreaker & More (ARV $500 Each); Grand Also Gets Cast-Signed Baywatch Poster (Total ARV $25,500); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-03-15",
    url: "https://www.coronausa.com/pages/baywatch",
    added: "2026-12-17",
  },
  {
    id: 947,
    title: "Monica + Andy \u201c10 Doors of December\u201d Giveaway",
    type: "sweepstakes",
    prizes: "10 Winners (1 per Door): $500 Monica + Andy Gift Card Each (Total ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-21",
    url: "https://monicaandandy.com/pages/10-doors-of-december",
    added: "2026-12-17",
  },
  {
    id: 948,
    title: "Marriott Bonvoy x Uber Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand Winner: 3,000,000 Marriott Bonvoy Points + $11,250 Check for Taxes (ARV $48,750); 50 US + DC, 18+ (Marriott Bonvoy + Uber Accounts Must Be Linked)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://uber.marriott.com/en-us",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 949,
    title: "Ulta Beauty \u201cMagic Starts With You\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand Winner: 2-Night Trip for 2 to Ulta Beauty World 2027 in Anaheim, CA — Airfare, Hotel, Event Tickets, Swag Bag, $500 Mastercard Prepaid Card + $4,000 Tax Check (ARV $14,950); 50 US + DC, Age of Majority (Ulta Rewards Member)",
    frequency: "Enter Once",
    ends: "2026-12-26",
    url: "https://themagicstartswithyou.com",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 950,
    title: "SiriusXM Fall Out Boy Contest",
    type: "sweepstakes",
    prizes: "1 Grand Winner: Trip for 2 to Los Angeles — Airfare, 2-Night Hotel, 2 Premium Tickets to Fall Out Boy at Dodger Stadium (Aug 21, 2027), Meet & Greet Passes + VIP Lounge Package (ARV $3,500); US/DC/PR, 21+ (SiriusXM Subscriber)",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://www.siriusxm.com/fobtour2027",
    added: "2026-12-17",
  },
  {
    id: 951,
    title: "SiriusXM Ella Langley Contest",
    type: "sweepstakes",
    prizes: "1 Grand Winner: Trip for 2 to Nashville, TN — Airfare, 2-Night Hotel, 2 VIP Tickets to Ella Langley (May 6, 2027, Bridgestone Arena) + Signed Merch (ARV $3,500); US/DC/PR, 21+ (SiriusXM Subscriber)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.siriusxm.com/ellatour",
    added: "2026-12-17",
  },
  {
    id: 952,
    title: "Green Mountain Coffee Roasters \u201c12 Days of Brucemas\u201d Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners (1/Day): Keurig Brewer + Green Mountain K-Cup Pods, Owala Mug, Tote & Daily Prize Bundle (Total ARV $4,592); 50 US + DC, 18+ (Enter via @greenmtncoffee Instagram)",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://www.keurig.com/hub/lifestyle/12-days-of-brucemas-holiday-sweepstakes",
    added: "2026-12-17",
  },

  {
    id: 925,
    title: "SI Swimsuit \u201c12 Days\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "13 Winners: 12 Daily Prize Packages (ARV up to $2,500 Each) + Grand: Combined Products, Gift Cards, Subscriptions & Services Package (ARV up to $10,000); US, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://swimsuit.si.com/12-days-of-swimsuit-sweepstakes",
    hot: true,
    added: "2026-12-16",
  },
  {
    id: 926,
    title: "MSI \u201cThe Gingerbread House\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "26 Winners: MSI Modern 15 F1M Laptop ($815), MPG 322URX QD-OLED Monitor ($802), GeForce RTX 5060 Ti GPU ($849), 20 \u00d7 Liberator GP12 + Chameleon Light Bundle ($350 Each) + 3 \u00d7 Holiday Gift Pack ($185 Each); Worldwide, 18+ (Excl. Thailand, Italy, Turkey, China, Russia, Belarus & Sanctioned Regions)",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://www.msi.com/Landing/2026-merry-christmas",
    added: "2026-12-16",
  },
  {
    id: 927,
    title: "Matcha \u201cWin a Year of Free Matcha\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "23 Winners: 3 Grand: 12 \u00d7 80g First Harvest Matcha Tins (ARV $948 Each) + 20 Runner-Up: Ceremonial Grade Sampler + Matcha Energy Bars Box (ARV $100.99 Each; Total ARV $4,863.80); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://matcha.com/pages/win-a-year-of-matcha",
    added: "2026-12-16",
  },
  {
    id: 928,
    title: "uDiscover Music \u201cBest of\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 10 Vinyl & Box Sets incl. The Beatles Rubber Soul Special Edition, KISS Destroyer 50th Anniversary, Amy Winehouse Back To Black 20, Jackson 5 Christmas Album & Smashing Pumpkins Gish 35th Anniversary; US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://www.udiscovermusic.com/competitions/best-of-2026-giveaway/",
    added: "2026-12-16",
  },
  {
    id: 929,
    title: "Kendra Scott \u201cLonghorn Loyalty\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "34 Winners: Texas Longhorns Tickets, Kendra Scott Jewelry & Experiences incl. Diamonds & Galentine\u2019s Date Night (ARV $2,100; Total ARV $11,150); US, 18+ (Void FL, NY, RI)",
    frequency: "Enter Once",
    ends: "2027-05-09",
    url: "https://texaslonghorns.com/sports/2026/9/24/kendrascott",
    added: "2026-12-16",
  },
  {
    id: 930,
    title: "Frontier Airlines \u201c\u2019Tis the Season to GoWild\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: 2027 GoWild Annual Pass + Travel Gift Bundle Each (Luggage, Headphones, Weekender Bag, Comfort Kit or Backpack/Camera; Total ARV $3,645); US + DC, 18+ (Frontier Miles Number Required, Free to Join)",
    frequency: "Enter Daily",
    ends: "2026-12-18",
    url: "https://signup.flyfrontier.com/tis-the-season-to-gowild-sweepstakes",
    hot: true,
    added: "2026-12-16",
  },
  {
    id: 931,
    title: "My Place Hotels \u201c12 Days of Reveals\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners: Daily Prizes incl. Beats Solo Buds, KODAK PIXPRO Camera, One-Night Hotel Stay & Carry-On Luggage + Grand: All 11 Daily Prizes (ARV $849.32; Total ARV $1,698.64); US + DC, 18+ (19+ AL/NE, 21+ MS; Free Stay Rewarded Membership Required)",
    frequency: "Enter Daily",
    ends: "2026-12-21",
    url: "https://myplacehotels-web.vercel.app/12-days-of-stay-rewarded-reveals",
    added: "2026-12-16",
  },
  {
    id: 932,
    title: "Grown In Idaho \u201cSeason of Giving\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Ultimate Fry Gift Pack \u2014 2 Air Fryers, Year\u2019s Supply of Super Crispy Fries Coupons for Winner + Friend, Holiday Gift Bundle & Spud Gear (ARV $1,109); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-18",
    url: "https://woobox.com/5sicdb",
    added: "2026-12-16",
  },
  {
    id: 934,
    title: "Atlantic Union Bank \u201cFinancial Insomnia\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: $10,000 Cash Each (Total ARV $20,000); VA, MD, NC & DC Only, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://aubhelpsyousleep.com/",
    hot: true,
    added: "2026-12-16",
  },
  {
    id: 935,
    title: "T-Mobile Tuesdays Week #550 Sweepstakes",
    type: "sweepstakes",
    prizes: "25 Winners: $200 Atom Tickets Movie Credit + $200 Visa eGift Card Each (ARV $400 Each; Total ARV $10,000); US + DC, PR & USVI, 18+",
    frequency: "Enter Once",
    ends: "2026-12-21",
    url: "https://amoe.tmt.t-mobile.com/",
    added: "2026-12-16",
  },
  {
    id: 936,
    title: "JSX \u201c12 Days of Winter\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners: Daily Prizes up to Roundtrip JSX Flights to Cabo for 2 + 6 Nights at Nobu Hotel Los Cabos ($5,000; Total ARV $19,547.94); US, 21+ (Void FL, NY, RI)",
    frequency: "Enter Daily",
    ends: "2026-12-26",
    url: "https://app.viralsweep.com/sweeps/full/b9b139-244712",
    hot: true,
    added: "2026-12-16",
  },
  {
    id: 937,
    title: "Blue Delta Jeans Holiday Giveaway",
    type: "sweepstakes",
    prizes: "6 Winners: 3 His Sets \u2014 Custom Blue Delta Jean + Waxed Canvas Duffle (ARV $800 Each) + 3 Hers Sets \u2014 Custom Jean + Waxed Canvas Tote (ARV $675 Each; Total ARV $4,425); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-21",
    url: "https://www.bluedeltajeans.com/pages/holiday-giveaway#enter",
    added: "2026-12-16",
  },
  {
    id: 938,
    title: "Soda City Sells \u201c$10,000 for a Subscriber\u201d Cash Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash (ARV $10,000); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-26",
    url: "https://sweepwidget.com/c/104207-dp2u8gix",
    hot: true,
    added: "2026-12-16",
  },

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
  {
    id: 726,
    title: "BHG “Winner Wonderland” Giveaway 2026",
    type: "sweepstakes",
    prizes: "31 Daily Prizes (1/Day, Dec 1–31): PlayStation 5 Digital ($599), Robot Vacuum & Mop ($649.98), Oura Ring ($499), KitchenAid Mixer ($499), Apple Watch ($449), Kindle Paperwhite, Ninja CREAMi + More (Total ARV ~$7,900); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.bhg.com/sweepstakes/entry?sweepId=wonderland2026-eo",
    added: "2026-12-01",
  },

  {
    id: 728,
    title: "The Spruce Eats “Save Your Kitchen” Sweepstakes",
    type: "sweepstakes",
    prizes: "$10,000 Check (ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.thespruce.com/10kFall26",
    hot: true,
    added: "2026-12-01",
  },

  {
    id: 729,
    title: "Valpak “Kraken” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $1,000 Kraken Account Credit Each (Total ARV $10,000); 50 US + DC (Excl. FL, NY, ME), 18+",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://www.valpak.com/kraken",
    added: "2026-12-01",
  },

  {
    id: 730,
    title: "T-Mobile “Get $5K Give $5K” Sweepstakes",
    type: "sweepstakes",
    prizes: "52 Winners: $5,000 Cash to Winner + $5,000 Donation to Winner’s Chosen Local Non-Profit (ARV $10,000 per Prize Package; Total ARV $520,000); 50 US + DC + PR + USVI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://www.joyofconnection.com",
    hot: true,
    added: "2026-12-01",
  },


  {
    id: 732,
    title: "Pepsi “Ultimate Tailgate Kit” Sweepstakes at Hooters",
    type: "sweepstakes",
    prizes: "8 Winners: 3 × 55-Inch Smart TV + Pepsi Tailgate Kit (Cooler, Can Coolers, Chair, Cornhole Set; ARV $1,000 Each) + 5 × Tailgate Kit Only (ARV $500 Each; Total ARV $3,500); 50 US + DC, 18+ (19 in AL & NE)",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://pepsipromos.com/hooters",
    added: "2026-12-01",
  },





  {
    id: 748,
    title: "Young Sheldon “The Cat in the Hat” Sweepstakes",
    type: "sweepstakes",
    prizes: "516 Winners: Grand: $5,000 Amex Gift Card + The Cat in the Hat Digital Download (ARV $5,030) + 15 Daily $500 Gift Card/Cash Prizes with Download + 500 Runner-Up Digital Downloads (Total ARV $27,980); 50 US + DC, 18+ (Daily Word of the Day Required)",
    frequency: "Enter Daily",
    ends: "2026-12-19",
    url: "https://youngsheldonweeknights.com/",
    hot: true,
    added: "2026-12-02",
  },

  {
    id: 749,
    title: "Epic Breckenridge Getaway 2027 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Cash + 5-Night Breckenridge Grand Vacations Resort Stay + 4 Ski Passes (4 Days Each) + $250 Dining Credit (ARV $7,000); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://bestofbreck.com/epic-breckenridge-getaway-2027/",
    added: "2026-12-02",
  },

  {
    id: 750,
    title: "Sweetwater Sound “$5K Guitar Rig” Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: PRS S2 Mira 594 Satin Guitar ($1,899) + Marshall JVM410 Head ($1,999.99) + Marshall 1960A Cab ($1,099.99) + True North Cables (ARV $5,156.98); 50 US + DC (Excl. FL, NY, RI), 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.sweetwater.com/giveaway/",
    added: "2026-12-02",
  },

  {
    id: 751,
    title: "Zolli Candy “Ultimate Family Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "11 Winners: Grand: 5-Day/4-Night All-Inclusive AVA Resort Cancun Stay for 2 Adults + 2 Children (12 & Under) + Up to $2,000 in Flight Gift Cards + 10 Zolli Candy Bundles ($50 Each; Total ARV $4,500); US, 18+",
    frequency: "Enter Once",
    ends: "2027-04-30",
    url: "https://shop.zollipops.com/pages/zolli-candy-x-ava-resort-cancun-sweepstakes",
    added: "2026-12-02",
  },

  {
    id: 752,
    title: "CruiseClub.com “Star of the Seas” Cruise Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 7-Night Royal Caribbean Star of the Seas Caribbean Cruise for 2 in a Balcony Cabin from Port Canaveral, incl. Taxes/Port Fees (ARV $4,500; Airfare Not Included); US, 21+",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://cruiseclub.com/star-of-the-seas-cruise-giveaway/",
    added: "2026-12-02",
  },

  {
    id: 758,
    title: "Bass Pro Shops & Cabela\u2019s \u201cThe Great Outdoors 2026\u201d Giveaway",
    type: "sweepstakes",
    prizes: "3 Winners: Grand: 2027 Toyota Tundra Limited TRD Off-Road (MSRP up to $75,000, US Entrants Only) + 2027 Bass TRACKER 175 CC Boat w/60hp Mercury & Trailer (ARV $25,995) + 2025 TRACKER OFF ROAD 600 ATV (ARV $7,999) (Total ARV $108,994); Continental US + DC, 21+ (Excl. AK/HI)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.basspro.com/b/great-outdoors-giveaway",
    hot: true,
    added: "2026-12-03",
  },

  {
    id: 759,
    title: "OREO \u201c2026 Holiday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: Grand: 6-Night Trip for 2 to Lapland, Finland \u2014 Roundtrip Coach Airfare, Hotel, Airport Transfers, $2,000 Activity Allowance, Gift Bag + $2,710 Spending Money (ARV $16,260) + 3 \u00d7 Year\u2019s Supply of OREO Cookies (ARV $240 Each; Total ARV $16,980); 50 US + DC, 18+ (PR 21+)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.oreo.com/holiday",
    hot: true,
    added: "2026-12-03",
  },

  {
    id: 760,
    title: "Potandon Produce \u201cGiant Hawaiian\u201d Giveaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Hawaii \u2014 Roundtrip Economy Airfare + 4 Consecutive Nights Hotel (ARV $7,052); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://www.sproutstakes.com/",
    added: "2026-12-03",
  },






  {
    id: 769,
    title: "Niche $50,000 No Essay Scholarship Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $50,000 Cash Scholarship (ARV $50,000); US Legal Residents, Current or Prospective College Students, 18+ (or 13+ with Parent/Guardian Consent; Void in PR + Territories; 1 Entry + 1 Optional Bonus Entry via App Login or Mail-in Postcard)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.niche.com/colleges/scholarships/50k-no-essay-scholarship-2026",
    hot: true,
    added: "2026-12-04",
  },

  {
    id: 770,
    title: "Rutherford Hill \u201cNapa Above & Beyond\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 2-Night Rutherford, CA Trip \u2014 Round-Trip Coach Airfare, Ground Transport, 2 Hotel Nights, VIP Rutherford Hill + Chimney Rock Experiences, Dinner for 2 on 2 Days + Hot Air Balloon Experience (ARV up to $5,000; No Alcohol Included); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.rutherfordhill.com/aboveandbeyondsweeps",
    added: "2026-12-04",
  },

  {
    id: 772,
    title: "ReliveX \u201cChristmas On Us\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $2,500 by Bank Transfer or Check + Up to 57 Daily Prizes: $100 Gift Card Each for Free Entries (Total ARV approx. $16,750); 50 US + DC (Excl. NY, FL, RI), 18+ (19+ AL/NE, 21+ MS; 1 Free Entry/Day, Each Counts for Remaining Daily Drawings + Grand Prize)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://relivex.com/pages/christmas-free-entry",
    added: "2026-12-04",
  },

  {
    id: 773,
    title: "Rejuvenation \u201cHoliday Home\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $2,000 Rejuvenation Gift Card (ARV $2,000); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-25",
    url: "https://www.rejuvenation.com/pages/holiday-home-sweepstakes-2026/",
    added: "2026-12-04",
  },

  {
    id: 774,
    title: "Dickies \u201cBuilt For The Holidays\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "1 Winner: $750 Dickies.com Gift Card + Exclusive Custom Dickies Jacket (ARV $150; Total ARV $900); 50 US + DC (Excl. RI), 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.dickies.com/en-us/pages/built-for-the-holidays-sweepstakes-2026-entry-form",
    added: "2026-12-04",
  },


  {
    id: 780,
    title: "Best Buy \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "54 Winners: Grand (2): 4-Day/3-Night Trip for 2 to Super Bowl LXI, Inglewood, CA Feb 14, 2027 \u2014 Airfare, Hotel, 2 Game + 2 Tailgate Tickets, Ground Transport, $100 Cash + $2,000 Tax Gross-Up (ARV $15,000\u2013$18,000 Each); First (2): TCL 98-Inch QM8L TV + Soundbar w/ Geek Squad Install (ARV $4,899.89 Each); Second (50): $50 My Best Buy Certificate; 50 US + DC + PR, 18+, My Best Buy Member (Free) to Enter Online, Best Buy Winners in Prior 6 Months Ineligible",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.bestbuy.com/site/sweepstakes/super-bowl-lxi/pcmcat1793925199919.c",
    hot: true,
    added: "2026-12-05",
  },

  {
    id: 781,
    title: "Best Buy Gamers \u201cUltimate PlayStation Set Up\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "100 Winners: Grand (1): PS5 Slim 1TB + Wolverine DualSense Controller + 27-Inch PlayStation QHD Monitor + PULSE Elevate Speakers + PULSE Elite Headset (ARV $1,454.95); First (24): PS5 Slim 1TB (ARV $649.99 Each); Second (75): Wolverine DualSense Controller (ARV $84.99 Each); Total ARV $23,428.96; 50 US + DC + PR, 18+, Free My Best Buy Membership for Online Entry (Mail-in for Non-Members), Prior-6-Month Best Buy Winners Ineligible",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://www.bestbuy.com/site/sweepstakes/playstation-sweepstakes/pcmcat1792422515711.c",
    added: "2026-12-05",
  },

  {
    id: 782,
    title: "Cutwater x PGA Tour Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand (1): Trip for 2 to 2027 PGA Tour Championship, Frisco, TX May 20\u201323, 2027 \u2014 2 Tickets, Airfare, 4 Hotel Nights, Airport Transport (ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://xp.audience.io/contest/1913097?ref=ulink&app_type=contest&share_type=&ulink_stat_id=157488932",
    added: "2026-12-05",
  },

  {
    id: 783,
    title: "Coca-Cola / Sodexo \u201cHoliday Magic Match\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "Grand (10): $1,000 E-Check Each (Total ARV $10,000); 50 US + DC, 18+; Free Daily Online Entry, No Purchase/QR/App Required",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://holidaymagicmatch.com/",
    added: "2026-12-05",
  },


  {
    id: 785,
    title: "Princess Cruises \u201cWeekend Warrior\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand (1): Two Princess Cruises Vouchers Totaling $2,600 Toward 4\u20137 Day Balcony Cruise for 2 (Caribbean, California Coast, or Mexico) + Goodstock by Nolan Ryan Weekend Warrior Steak Pack (ARV $2,750); 50 US + DC + Canada Excl. Quebec, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://sweeps.princesscruisespromo.com/",
    added: "2026-12-05",
  },

  {
    id: 786,
    title: "DUDE Wipes \u201cCleveland Browns Field Seat\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners (1 per Game): 2 Field-Level Tickets in Front of Dawg Pound to a 2026 Cleveland Browns Home Game, Club Access + Complimentary Food/Beverage (ARV $2,000 per Game; Transport Not Included); 50 US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-28",
    url: "https://app.viralsweep.com/sweeps/full/1d8b8e-241098?framed=1",
    added: "2026-12-05",
  },

  {
    id: 787,
    title: "Michelob Ultra \u201cSlopeside 26\u201327\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Entry Period 2 (Dec 1\u2013Feb 28; Period 1 Grand/First Prizes Closed Nov 30): 10 Winners: Pair of Skis + Ski Suit (ARV $674 Each); 50 US + DC, 21+ (Guests 21+); 1 Entry per Entry Period",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://www.michelobultra.com/superioraccess/slopeside26",
    added: "2026-12-05",
  },

  {
    id: 788,
    title: "We Are Teachers \u201cVery Merry Holiday Giveaway\u201d 2026",
    type: "sweepstakes",
    prizes: "31 Winners: Daily Dec Prizes (Gift Cards, iPad 11-Inch, AirPods Pro, Oura Ring 4, Ninja Creami, Kindle Paperwhite, etc.) + Grand: $1,000 Amazon Gift Card (Total ARV $6,150); 50 US + DC, 18+, ONLY Currently Employed Full-/Part-Time K-12 Educators at Accredited US Schools",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.weareteachers.com/hub/holiday-giveaway/",
    added: "2026-12-05",
  },


  {
    id: 794,
    title: "Popular Woodworking “December to Remember” Sweepstakes",
    type: "sweepstakes",
    prizes: "24 Winners (1 per Day): That Day's Calendar Prize (Daily Prizes/Values Shown on Entry Page); US, Canada + Mexico, 18+ (Enter on the Day That Prize Is Offered)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://woobox.com/2pca93",
    added: "2026-12-06",
  },


  {
    id: 796,
    title: "Valpak Concert Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand (1): 5 Pairs of Tickets (10 Total) to 5 iHeartRadio-Designated Concert Events Nearest Winner's Residence, Subject to Availability (ARV $1,250); 50 US + DC, 18+ or Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://valpak.com/concert",
    added: "2026-12-06",
  },



  {
    id: 800,
    title: "Bulleit & Bites Griddle Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Grand Winners (5 per Entry Period): Traeger Flatrock 3-Zone Griddle + Barbecue Prize Pack — Whiskey Smoker, Whiskey Cube Set, Mixing Glass, Bar Spoon, 2 Bulleit Rocks Glasses, Recipe Card (ARV $1,110.96 Each); 50 US Excl. VA, 21+ (Alcohol Not Part of Prize; Limit 1 Entry per Entry Period, Up to 3 Total)",
    frequency: "Enter Once",
    ends: "2027-06-30",
    url: "https://www.spiritspromos.com/bulleit/traeger-sweepstakes/en/submission/form",
    added: "2026-12-06",
  },

  {
    id: 806,
    title: "Filterbuy “Burnie’s Winner Wonderland” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $27,000 Check/Cash Award (ARV $27,000); USA, 21+ (Free Online Registration; Bonus Entries Available, No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://filterbuy.com/burnies-winner-wonderland/",
    hot: true,
    added: "2026-12-07",
  },


  {
    id: 809,
    title: "Kahlúa “Holiday Dunkin Coffee for a Year” Sweepstakes",
    type: "sweepstakes",
    prizes: "71 Winners: $600 in Dunkin’ Gift Cards Each — Coffee for a Year (Total ARV $42,600; Drawn by Jurisdiction); CT, FL, GA, IL, MD, MA, MN, NJ, NY, RI + DC Only, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.kahlua.com/en-us/dunkin-holiday/",
    hot: true,
    added: "2026-12-07",
  },

  {
    id: 810,
    title: "Gridwise “Holiday Driver Giveaway”",
    type: "sweepstakes",
    prizes: "6 Winners: Grand: $5,000 Cash + 5 Weekly $1,000 Cash Prizes (Total ARV $10,000); 50 US + DC Excl. NY + FL, 18+/Age of Majority (Free Entry Form Each Weekly Period — No Account Linking, Driving or Purchase Required)",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://gig.gridwise.io/holiday",
    hot: true,
    added: "2026-12-07",
  },


  {
    id: 813,
    title: "DHL InMotion “Advent Calendar” Competition",
    type: "sweepstakes",
    prizes: "25 Winners Across 24 Daily Drawings: Formula 1 Fan Packs, Manchester United Fan Pack/Signed Shirt, Signed AC Milan Football, €100 ESL Shop Vouchers, Formula E + Le Mans Merch (Total ARV ~€1,604); Worldwide, 16+ (Answer Daily Question; Each Drawing Open 48 Hours)",
    frequency: "Enter Daily",
    ends: "2026-12-25",
    url: "https://inmotion.dhl/en/advent-calendar",
    added: "2026-12-07",
  },


  {
    id: 820,
    title: "Kwik Fill “Celebrate the Season” Giveaway",
    type: "sweepstakes",
    prizes: "24 Winners: 20 Weekday/Weekly Packages ($190–$580 Each) + 4 Grand Packages ($1,100, $1,100, $1,300 + $2,300, Incl. $1,000–$2,000 in Kwik Fill Gift Cards) (Total ARV $12,950); NY, PA + OH Only, 18+ (No Purchase Necessary; Mail-in Entries Received by Dec 23, 2026)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.kwikfill.com/win",
    hot: true,
    added: "2026-12-08",
  },

  {
    id: 821,
    title: "Enfamil “A Year of Firsts” 2026 Rewards Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Three-Month Supply of Any Enfamil Formula + KiwiCo Panda Crate Each (ARV $2,118 Each; Total ARV $6,354); 50 US + DC, 18+ (Free Enfamil Family Beginnings/Rewards Account or Email AMOE; No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.enfamil.com/giveaways/",
    added: "2026-12-08",
  },

  {
    id: 822,
    title: "AMC “One Final Game” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Sony Gaming Bundle — 65-Inch BRAVIA 3 II 4K TV, BRAVIA Theater Bar 7 + Sub 7, PlayStation 5 Pro 2TB, Wireless Headset, DualSense Edge Controller, Gaming Chair, Jumanji: The Video Game for PS5 + $250 Gaming Gift Card (ARV $3,737.96); 48 Contiguous US + DC Excl. RI, 18+ (Enter with AMC Stubs Ticket Purchase or Free by Mail, Postmarked by Jan 4, 2027)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.amctheatres.com/one-final-game-sweepstakes",
    hot: true,
    added: "2026-12-08",
  },




  {
    id: 826,
    title: "Cricut “Sticker Your Season” Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: $250 Credit to cricut.com/shop Each (Total ARV up to $1,000); US Excl. Puerto Rico + Territories, 18+ (19+ AL/NE, 21+ MS; Unlimited Entries — Each Completed Qualifying Project or Free Mail-in Entry Counts Once)",
    frequency: "Enter Daily",
    ends: "2026-12-20",
    url: "https://cricut.com/blog/sticker-your-season/",
    added: "2026-12-08",
  },

  {
    id: 829,
    title: "Cash App “Bitcoin Draw” Sweepstakes",
    type: "sweepstakes",
    prizes: "Weekly Drawings: 1 × $5,000 in Bitcoin, 5 × $500 in Bitcoin + 250 × $20 in Bitcoin Per Week (Weekly Total ARV $12,500); US + DC Excl. NY, 18+, Eligible Cash App Account + Bitcoin Balance Required (Free AMOE Form; 1 Entry/Week)",
    frequency: "Enter Weekly",
    ends: "2026-12-25",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSffcYYTY0RCSNYLcX0j7AlFZksQJAjmXcP_qCBopDVYjkN-DQ/viewform",
    hot: true,
    added: "2026-12-09",
  },

  {
    id: 831,
    title: "Blue Buffalo “12 Days of Petmas” Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners: 11 First Prizes — Partner Items + 30-Day Supply of Blue Buffalo Food + Treats (ARV $362.16–$556 Each) + Grand: 12-Month Supply of Food + up to 36 Bags of Treats (ARV $2,100; Total ARV $6,773.44); 50 US + DC, 18+ (Follow @BlueBuffalo + Like/Comment on Daily Instagram Post; Each Daily Giveaway Open 7 Days)",
    frequency: "Enter Daily",
    ends: "2026-12-19",
    url: "https://www.bluebuffalo.com/natural-pet-food/petmas-sweeps/",
    added: "2026-12-09",
  },


  {
    id: 833,
    title: "Hellmann's “Score Big for Playoffs” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: 5 × $10,000 Check + 5 × Hellmann's/Best Foods Tailgating Merchandise (ARV $100 Each; Total ARV $50,500); 50 US + DC, 18+ (Limit 1 Entry/Person)",
    frequency: "Enter Once",
    ends: "2027-03-07",
    url: "https://www.scorebigforplayoffs.com/",
    hot: true,
    added: "2026-12-09",
  },

  {
    id: 834,
    title: "2026 TravisMathew x InterContinental Fiji Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4-Night InterContinental Fiji Trip for 2 — Fiji Airways Airfare, Hotel, Golf for 2, Daily Breakfast Credit, 100 FJD Resort Credit + $2,500 TravisMathew Online Discount Code (ARV $5,815); 50 US + DC + Canada Excl. Quebec (Check Official Rules for Age/Eligibility)",
    frequency: "Enter Once",
    ends: "2026-12-20",
    url: "https://travismathew.com/blogs/stories/2026-travismathew-x-intercontinental-fiji-holiday-sweepstakes",
    hot: true,
    added: "2026-12-09",
  },

  {
    id: 835,
    title: "Dr. Squatch Ultimate Doomsday Sweepstakes",
    type: "sweepstakes",
    prizes: "36 Winners: Grand: 5-Night NYC Trip for 2, Private Avengers: Doomsday Screening, Marvel Tour, Stunts Masterclass + $500 Dr. Squatch Gift Card (ARV $10,500), 5 × Xbox Series X (ARV $800 Each) + 30 × $100 Walmart Gift Card (Total ARV $17,500); 50 US + DC, 18+ (19+ AL/NE; Max 2 Entries/Person; Free Online Entry)",
    frequency: "Enter Once",
    ends: "2027-02-07",
    url: "https://drsquatch.entertowinprizes.com/",
    hot: true,
    added: "2026-12-09",
  },


  {
    id: 837,
    title: "Visible by Verizon Trip to the WM Phoenix Open Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: Trip for 2 to WM Phoenix Open Feb 10–15, 2027 — Airfare, 5 Hotel Nights, 2 Tournament Tickets, 2 Birds Nest Hospitality Tickets + $1,500 Check Each (ARV $8,000 Each; Total ARV $16,000); US + DC, 18+ (19+ AL/NE; Enter by Texting VISIBLE to 23955 or Email per Official Rules — No Web Form)",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://www.visible.com/content/dam/value/visible/apple/visible-by-verizon-trip/Trip-Text-Mail-in-AMOE-Full-FINAL.pdf",
    hot: true,
    added: "2026-12-09",
  },

  {
    id: 838,
    title: "G Adventures Holiday Holiday Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Travel Voucher up to $4,999 Toward a Single G Adventures Tour Booking for 1–2 People (Max ARV $4,999; Book by Mar 31, 2027, Travel by Jul 31, 2027); USA + Select Countries, 18+ (Newsletter Signup Part of Entry Except CA)",
    frequency: "Enter Once",
    ends: "2026-12-22",
    url: "https://www.gadventures.com/holiday-giveaway",
    added: "2026-12-09",
  },

  {
    id: 840,
    title: "Buffalo Trace “Gameday Untamed” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 4 to Bozeman, Montana Feb 12–15, 2027 — Airfare, 3 Nights Premium Lodging, $6,000 Food & Beverage Allowance for Private Big Game Viewing, Ground Transport, Merch + Guided Outdoor Adventure (ARV $40,000); 50 US + DC, 21+ (Limit 1 Entry/Person)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.btbiggameuntamed.com/",
    hot: true,
    added: "2026-12-10",
  },

  {
    id: 841,
    title: "Bud Light Super Bowl LXI “Playoff Payoff” Sweepstakes",
    type: "sweepstakes",
    prizes: "102 Winners: 2 Super Bowl LXI Trip Packages for 2 — Game Tickets, 3 Hotel Nights + $2,000 Prepaid Card Each (ARV $10,000 Each; 1 CA, 1 Non-CA) + 100 × $25 Prepaid Digital Gift Cards (Total ARV $22,500); 50 US + DC, 21+ (5 Entry Periods)",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.budlight.com/SuperBowlLXI",
    hot: true,
    added: "2026-12-10",
  },

  {
    id: 842,
    title: "Campbell's Chunky “NFL” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: Autographed NFL Jerseys, Full-Size Helmets + Mini-Helmets from Mark Andrews, Aaron Jones, Dion Dawkins, Kyle Juszczyk + More (ARV $109–$299.99 Each; Total ARV $1,948.94); 50 US + DC, 18+ (Pick 1 Player's Prize; Limit 1 Entry)",
    frequency: "Enter Once",
    ends: "2026-12-21",
    url: "https://www.campbells.com/chunky-giveaway/",
    added: "2026-12-10",
  },



  {
    id: 845,
    title: "White Claw “12 Days of CLAW-Mas” Giveaway",
    type: "sweepstakes",
    prizes: "303 Winners: Grand: 5-Day/4-Night Warm Weather Trip for 4 to Hawaii, Costa Rica or Bahamas + $4,000 Check (ARV up to $25,395) + 302 First Prizes incl. Pizza Oven Bundles, $100/$300 eGift Cards, Projectors + More (Total ARV $58,995); 48 Contiguous US Excl. ME + DC, 21+ (Shore Club Signup; Limit 1 Entry)",
    frequency: "Enter Once",
    ends: "2026-12-20",
    url: "https://www.whiteclaw.com/shore-club-signup",
    hot: true,
    added: "2026-12-10",
  },

  {
    id: 846,
    title: "-196 Vodka Seltzer “Hatelist” Sweepstakes",
    type: "sweepstakes",
    prizes: "126 Winners: Grand: $15,000 Travel Voucher for Trip for 2 to Japan — Airfare + 7 Nights Lodging + 125 Drop Prizes incl. Coolers, Bucket Hats, Hoodies + Karaage Night Kits; 50 US + DC, 21+ (Instagram Comment + Registration; 1 Entry per Drop Period; Free Mail-in Option)",
    frequency: "Enter Once",
    ends: "2026-12-18",
    url: "https://hatelist.minus196.com/",
    hot: true,
    added: "2026-12-10",
  },


  {
    id: 848,
    title: "Real Good Foods Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "105 Winners: 5 × $1,000 Target Gift Card + 100 × $100 in Real Good Foods Free Product Coupons (Total ARV $15,000); 50 US + DC Excl. FL, NY, RI, 18+ (Free Registration Form — No Photo Required)",
    frequency: "Enter Daily",
    ends: "2026-12-21",
    url: "https://realgoodfoods.com/pages/rgf-sweepstakes-dec-2026",
    added: "2026-12-10",
  },

  {
    id: 849,
    title: "Disney+ Perks “Ice Age: Boiling Point” Premiere Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Day/2-Night Trip for 2 to Ice Age: Boiling Point Premiere in Los Angeles or New York — Airfare, Hotel, Ground Transport, Premiere Admission + $100 Cash (ARV $2,960); 50 US + DC, 18+ (Disney+ Perks Login or Free Email AMOE per Official Rules; Ends 8:59 AM PT Dec 30)",
    frequency: "Enter Daily",
    ends: "2026-12-30",
    url: "https://perks.disneyplus.com",
    added: "2026-12-10",
  },

  {
    id: 850,
    title: "DIRECTV PERKS “$1 Million Holiday Drop” Sweepstakes",
    type: "sweepstakes",
    prizes: "20,000 Winners: DIRECTV Visa Reward Cards — 8 × $500, 200 × $250, 3,262 × $100, 8,262 × $50 + 8,268 × $25 (Total ARV $1,000,000); 50 US + DC, 18+ (19+ AL/NE, 21+ MS), Residential DIRECTV Customers as of Nov 30, 2026 (Max 10 Entries; Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://perks.directv.com/",
    hot: true,
    added: "2026-12-10",
  },

  {
    id: 852,
    title: "Credit One Bank “Credit Comeback” Contest",
    type: "sweepstakes",
    prizes: "Up to 34 Winners: $3,400 Cash + $2,266.67 Tax Gross-Up Each (ARV $5,666.67 Each; Total ARV $192,666.78) — Submit ≤100-Word Essay or ≤30-Second Video on Your Credit Comeback Story; 50 US + DC, 18+, Valid US Driver's License/Government Photo ID (Limit 1 Entry/Person)",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.creditonebackscomebacks.com",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 853,
    title: "Beyond Menu “$5,000 Gift Card” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 in Visa/Amex/Comparable Prepaid Gift Cards (ARV $5,000); US + DC + Puerto Rico, 18+ (Free Online AMOE: 5 Entries/Submission, Max 50 Total; Winner Submits Photo with Promotional Item + W-9)",
    frequency: "Enter Daily",
    ends: "2027-03-31",
    url: "https://swpp.me/a/bmsweepstakes",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 854,
    title: "White Claw “Coachella 2028 Passes” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Up to 2 GA Passes to One 2028 Coachella Weekend (Apr 7–9 or 14–16, 2028) + $3,000 Check (ARV up to $4,600); 50 US + DC, 21+ (Free Shore Club Membership Required)",
    frequency: "Enter Daily",
    ends: "2027-04-30",
    url: "https://www.whiteclaw.com/sweepstakes/wccoachella28",
    hot: true,
    added: "2026-12-11",
  },


  {
    id: 856,
    title: "K9 Natural “20th Anniversary Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: Grand: Monterey, CA Pet-Friendly Getaway for 2 — 2 Nights Portola Hotel & Spa, Roundtrip Airfare, Ground Transport, $500 Visa Gift Card + 3-Day Pet Food Supply (ARV $3,100); Second: 1-Year Supply Freeze-Dried Dog Food (ARV $1,900) or Cat Food (ARV $1,100); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://us.k9felinenatural.com/pages/20th-anniversary-sweepstakes",
    added: "2026-12-11",
  },

  {
    id: 857,
    title: "Kameron Marlowe “Golf Flyaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Orlando, FL (~Feb 25–27, 2027) — Roundtrip Airfare, 2 Nights Hotel, 2 Concert Tickets + Round of Golf with Kameron Marlowe (ARV $3,000); US, 18+ (Check Official Rules for State Exclusions)",
    frequency: "Enter Once",
    ends: "2027-01-11",
    url: "https://forms.sonymusicfans.com/campaign/kameron-marlowe-golf-giveaway/",
    added: "2026-12-11",
  },

  {
    id: 858,
    title: "Coors Light “Football” Sweepstakes",
    type: "sweepstakes",
    prizes: "531 Winners: Grand: VIP ESPN College GameDay Trip for 4 (2027/28 Season) — Airfare, 2 Nights Hotel, $250, Set Tour + 4 Game Tickets (ARV $8,840) + 34 Ticket Prizes, Jackets, Hats, Banners + Caps (Total ARV $32,767); US, 21+ (Check Official Rules for State Exclusions)",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.coorslight.com/en-US/football",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 859,
    title: "Icy Hot “Winter Recovery” Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: $2,000 Spa Gift Card Each (Total ARV $4,000); 50 US + DC, 18+ (19+ AL/NE)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://recoveryspacredit.com",
    added: "2026-12-11",
  },

  {
    id: 860,
    title: "1st Phorm “12 Days of Christmas” Sweepstakes",
    type: "sweepstakes",
    prizes: "78 Winners Across 12 Daily Drawings: Gift Cards, Bundles, Theragun Mini Recovery Bundle, Hoka Athlete Bundle, Centr Bench, Concept2 BikeErg + $250 Gift Card + App Subscription (Total ARV $16,221; One Entry Carries Forward to Remaining Drawings); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-18",
    url: "https://1stphorm.com/pages/sweepstakes-christmas-day-two",
    added: "2026-12-11",
  },


  {
    id: 862,
    title: "Pepsi “Take Flight” Super Bowl LXI Sweepstakes",
    type: "sweepstakes",
    prizes: "41 Winners: Grand: Super Bowl LXI Trip for 2 to Inglewood, CA (Feb 12–15, 2027) — 2 Game Tickets, Roundtrip Airfare, 3 Nights Hotel, Ground Transport, Gift Bags + $500 Check (ARV up to $11,400) + 30 × $200 NFLShop.com eGift Cards + 10 JetBlue Prize Packs (2 Flight Certificates Each, ARV $500/Pack); 50 US + DC, 18+ (19+ AL/NE; JetBlue TrueBlue Members Get Double Entries)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://takeflightwithpepsi.com/",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 863,
    title: "Unilever Holiday “Refresh Your Routine” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $500 RevTrax Universal Mobile Offer Each for Dove, Degree, Axe, TRESemmé, Nexxus, Vaseline, SheaMoisture + More Unilever Brands (Total ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.pdatapartners.com/hf/Unilever/HolidaySweeps/",
    added: "2026-12-11",
  },

  {
    id: 864,
    title: "GoBowling “Free Bowling for a Year” 2027 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,300 Check ($25/Week for 52 Weeks of Bowling; ARV $1,300); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://gobowling.com/2027freebowlingforayear/",
    added: "2026-12-11",
  },

  {
    id: 867,
    title: "Ritchie Bros. SMS Giveaway \u2014 Win a 2027 Ford F-150",
    type: "sweepstakes",
    prizes: "Grand: 2027 Ford F-150 4-Door XLT SuperCrew (ARV $58,000; Pickup As-Is at Orlando/Davenport, FL Auction Site); US, 18+ Excl. NY (Valid US Mobile; Must Stay SMS-Subscribed Through End)",
    frequency: "Enter Once",
    ends: "2027-02-17",
    url: "https://cloud.e.rbauction.com/sms-contest",
    hot: true,
    added: "2026-12-12",
  },
  {
    id: 868,
    title: "OluKai 2026 Holiday Trip Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 5-Day/4-Night Maui Trip for up to 8 \u2014 Grand Wailea (2 Rooms), up to 8 Round-Trip Economy Airfares + Footwear for 8 (ARV $18,000); 50 US + DC, 18+ (Free Entry Form; Mail-in AMOE Postmarked by Dec 19, 2026)",
    frequency: "Enter Once",
    ends: "2026-12-25",
    url: "https://olukai.com/pages/wailea-holiday-trip-giveaway",
    hot: true,
    added: "2026-12-12",
  },
  {
    id: 869,
    title: "Express Wash Concepts \u201cHoliday $10K Giveaway\u201d",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Cash by Check/ACH; IN, MI, NC, OH, PA + VA Only, 18+ (Free Online Entry, No Purchase/Membership Needed)",
    frequency: "Enter Once",
    ends: "2026-12-27",
    url: "https://go.expresswashconcepts.com/10k",
    hot: true,
    added: "2026-12-12",
  },
  {
    id: 870,
    title: "Lidl 2026 Winter Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "109 Winners: Grand: Europe Trip for 2 \u2014 7 Nights 4-Star Hotel + Airfare + ~$500 Visa eGift Card (ARV $8,000) + 3 \u00d7 $5,200 in Groceries, 5 \u00d7 $1,300, 100 \u00d7 $400 (Total ARV $70,100); NY, PA, NJ, MD, VA, GA, NC, SC, DE + DC Only, 21+ (Free Lidl Plus Membership; Enter via Daily Mystery Box in App, 1 Entry Total)",
    frequency: "Enter Once",
    ends: "2026-12-24",
    url: "https://www.lidl.com/c/lidl-plus-holiday-countdown/s10104757",
    added: "2026-12-12",
  },
  {
    id: 871,
    title: "2027 Royal Rumble Flyaway Sweepstakes Presented by Cricket Wireless",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to Royal Rumble in Glendale, AZ (Feb 6, 2027) \u2014 Airfare, 2 Hotel Nights, Ground Transport, 2 Tickets + $500 Prepaid Gift Card (ARV $7,500); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://www.cricketsweepstakes.com/wwe",
    added: "2026-12-12",
  },
  {
    id: 872,
    title: "Dream Vacations / CruiseOne Royal Caribbean Cruise Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Royal Caribbean Cruise Voucher up to $5,000 Toward 1 Balcony Cabin (Book by Jul 12, 2027; Depart by Dec 31, 2027); 50 US + DC, Canada Excl. Quebec + US Territories, 18+",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://www.DreamVacations.com/Contest",
    added: "2026-12-12",
  },
  {
    id: 873,
    title: "Regal \u201cFly to Family Fun\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: San Francisco Trip for 4 \u2014 Round-Trip Flights, 3-Night 4-Star Hotel with Breakfast, Bike Tour, Attraction Admission + SF Bay Cruise (ARV $4,995); 50 US + DC Excl. RI, 18+ (Free AMOE: Email Name + Phone to RCCSweepstakes@regalcinemas.com, Subject \u201cFly to Family Fun Sweepstakes\u201d)",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://rewards.regmovies.com/",
    added: "2026-12-12",
  },
  {
    id: 874,
    title: "Resolute Racing Eclipse Awards Sweepstakes 2026 (NTRA)",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to the 56th Eclipse Awards at The Breakers Palm Beach \u2014 2 \u00d7 $500 Travel Vouchers, 2 Nights Hilton West Palm Beach, 2 Tickets + $250 Attire Stipend (ARV $3,800); US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://www.ntra.com/eclipse-awards/resolute-racing-eclipse-awards-sweepstakes-2026/",
    added: "2026-12-12",
  },
  {
    id: 875,
    title: "LIVE with Kelly and Mark \u201cHoliday Self-Care\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $2,000 Check + 12-Month Hand & Stone Membership, Monthly Massage/Facial (ARV $3,079; Cash Substitute if Far from a Location); 50 US + DC, 18+ (Short Statement on Holiday Relaxation Required, Not Judged)",
    frequency: "Enter Daily",
    ends: "2026-12-23",
    url: "https://livewithkellyandmark.com/uncategorized/holiday-self-care-inbox/",
    added: "2026-12-12",
  },
  {
    id: 876,
    title: "Seaglass \u201cDry January\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Grand: $2,500 Visa Gift Card + 2 Runners-Up: $250 Visa Gift Card Each (Total ARV $3,000); US, 21+ (Excl. PR/Territories)",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.seaglasswineco.com/dry-january-sweepstakes/",
    added: "2026-12-12",
  },
  {
    id: 877,
    title: "Reckitt Grocery Gift Card Sweepstakes (Lysol / Finish / Mucinex)",
    type: "sweepstakes",
    prizes: "4 Winners: $2,500 Visa Gift Card Each (Total ARV $10,000); 50 US + DC, 18+ (Excl. AK, HI, FL, NY, PR)",
    frequency: "Enter Once",
    ends: "2027-01-20",
    url: "https://reckitt.jebbit.com/5cf0mmdd",
    added: "2026-12-12",
  },
  {
    id: 878,
    title: "Stella Artois \u201cHoliday Chalice\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "104 Winners (8 Per Weekly Period): Code for a Customized Stella Artois Chalice (ARV $50 Each; Total ARV $5,200); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://www.stellaartois.com/StellaHolidayChalice",
    added: "2026-12-12",
  },

  {
    id: 882,
    title: "George Thompson Diamond Co. \u201cGolden Ticket\u201d Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 18k Yellow-Gold Three-Stone Natural Diamond Ring, ~6.55 ct Total Weight (ARV $68,799); US, 18+ Excl. NY, FL, RI (Free Online Entry, No Purchase Needed)",
    frequency: "Enter Daily",
    ends: "2026-12-24",
    url: "https://forms.gle/xKFKsQCCess2CTPK9",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 883,
    title: "Yesway / Allsup\u2019s \u201cRoute 66 Truck\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Ford F-150 Truck (ARV $60,000) + $5,000 Toward Tax/Title/License/Registration (Total ARV $65,000); AZ, MO, NE, NM, OK, SD, TX, WY Only, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://yesway.com/sweepstakes",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 884,
    title: "Menards \u201cTruck\u201d Sweepstakes \u2014 2026 Chevy Silverado",
    type: "sweepstakes",
    prizes: "Grand: 2026 Chevy Silverado 1500; US + Canada, 18+ Excl. Quebec (In-Store Entry Only at Menards Kiosk/App, No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.menards.com/main/menu11/sweepstakes/c-3407.htm",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 885,
    title: "Lowe\u2019s \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Super Bowl LXI Trip for 2 to Inglewood, CA (Feb 14, 2027) \u2014 Airfare, 3 Hotel Nights, 2 Game Tickets, Tailgate Passes + $2,000 (ARV up to $21,100) + 200 Winners: $10 Lowe\u2019s eGift Card; US + DC, 18+ (Free MyLowe\u2019s Rewards Membership Required)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.lowes.com/SuperBowLXIsweeps",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 886,
    title: "iHeartRadio \u201cSki-Doo Summit Edge\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2027 Ski-Doo Summit Edge Snowmobile (ARV $13,730); CO, ID, MT, UT Only, 18+ (Photo Upload Required to Enter)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.iheartradio.com/skidoo",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 887,
    title: "iRobot Roomba \u201cCleans, You Escape\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 5-Day/4-Night Kailua-Kona, Hawaii Trip for 2 + $1,000 Spending Money (ARV $7,740) + 10 Winners: Roomba Electro Plus ($399.99) + 20 Winners: $100 Prepaid Gift Card; US + DC, Age of Majority, Excl. NY, FL (Free Entry Is Mail-in Only, Postmark by Dec 31 \u2014 See Rules)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.irobot.com/en_US/sweepstakes.html",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 888,
    title: "Wild About Sprouts \u201cWild About Paradise\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Hawaii Trip for 2 \u2014 Round-Trip Airfare + 4 Hotel Nights, Travel Mar 1\u2013Oct 31, 2027 (ARV $7,052); US + DC, 18+ Excl. NY, FL, RI",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://www.wildaboutsweeps.com/",
    hot: true,
    added: "2026-12-13",
  },
  {
    id: 889,
    title: "Room & Board \u201c$5,000 Gift Card\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Room & Board Gift Card + up to $159 Delivery (ARV up to $5,159); US + DC, 18+ Excl. RI (Online Entry Opts into Marketing Texts; Mail-in AMOE Available)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://woobox.com/9dvwme",
    added: "2026-12-13",
  },
  {
    id: 890,
    title: "Premier League \u201cWatch with Spike Lee\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night New York City Trip for 3 to Watch a Premier League Match on TV with Spike Lee \u2014 Airfare + Hotel (ARV $3,000); US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.premierleague.com/en/news/4782431/watch-arsenal-match-with-spike-lee-in-us-sweepstake/",
    added: "2026-12-13",
  },
  {
    id: 891,
    title: "Techniks \u201cHoliday Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $1,000 Airline Voucher + $1,000 Hotel Voucher + $500 Visa Gift Card (ARV $2,500) + 4 Smaller Prize Winners; US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-18",
    url: "https://www.techniksusa.com/ga2026/",
    added: "2026-12-13",
  },
  {
    id: 892,
    title: "Dollar Flight Club \u201cSip, Savor & Sun\u201d Canc\u00fan Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night All-Inclusive Stay for 2 at Secrets The Vine Cancun (ARV $1,800) + up to $1,000 Flight Cash; 18+ (See Official Rules)",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://dollarflightclub.com/giveaways-and-sweepstakes-partnership/sip-savor-and-sun-sweepstakes-december-2026/",
    added: "2026-12-13",
  },
  {
    id: 893,
    title: "Quiksilver \u201cWinter \u201926\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: $1,000 Digital Quiksilver.com Gift Card; US + DC, 18+ Excl. RI (New Email Subscribers Only; Free Email Entry, Optional SMS Bonus Entry)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.quiksilver.com/pages/winter-26-giveaway",
    added: "2026-12-13",
  },

  {
    id: 897,
    title: "GasTown Sweepstakes — Harley-Davidson / Honda / Yamaha Vehicle Packages",
    type: "sweepstakes",
    prizes: "3 Grand Winners (1 per Entry Period) Choose a Vehicle Package: 2026 Harley-Davidson Road Glide (ARV $30,000), Honda Pioneer 1000-5 Deluxe ($23,199), Yamaha 3-Bike Package ($21,447) or Similar (Total ARV $86,000); 49 US + DC, 18+ Excl. FL, HI, NY",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.sweeppromo.com/GasTownGiveaway/amoe",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 898,
    title: "Corona “Football” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night Beach Trip for Winner + up to 5 Companions — Airfare, Hotel, $1,000 Spending Money + $5,000 Toward Taxes (ARV $21,250) + 100 First Prizes: Corona Tailgate Gear Bundle ($630 Each); US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.coronausa.com/pages/football-2026",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 899,
    title: "Captain Morgan “Tailgate” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Customized Captain Morgan Enclosed Cargo Trailer + $5,000 Check (ARV $20,000); 48 Contiguous US + DC, 21+ Excl. VA",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.spiritspromos.com/captain-morgan/tailgate-sweeps/en/submission/form",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 900,
    title: "Always Discreet “Protect the Moment” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2 Tickets to Super Bowl LXI (Feb 14, 2027, Inglewood, CA) + 3 Hotel Nights + $5,000 e-Check Toward Travel (ARV $12,950); 48 Contiguous US + DC, 18+ (Free Email Entry Available — See Official Rules, No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://alwaysdiscreetsweepstakes.com/",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 901,
    title: "Disney+ Perks “Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 5-Day/4-Night Super Bowl LXI Trip for 2 to Inglewood, CA (Feb 11–15, 2027) — Airfare, Hotel, 2 Game Tickets + $500 (ARV $11,836); 50 US + DC, 18+ (Free Email AMOE Available, No Subscription Required — See Rules)",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://perks.disneyplus.com",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 902,
    title: "Eddie Bauer “Red Rocks and Roam” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Club Wyndham Moab, Utah Stay for 4 + $2,000 Airline Credit + $1,000 Prepaid Card (ARV up to $9,000) + 12 Monthly $750 Cards + 52 Weekly $250 Cards (Total ARV $25,945); 50 US + DC + PR, 28+",
    frequency: "Enter Daily",
    ends: "2027-01-12",
    url: "https://ebacamoe.com/",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 903,
    title: "Carnival “Brian Christopher Slots” Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Grand Winners: Carnival Cruise up to 8 Nights, Balcony Room for 2 + $1,000 FunPlay Credit + up to $1,000 Airfare Credit (ARV up to $7,260 Each); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.carnival.com/Registration/Promotions/bcsweeps-2026",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 904,
    title: "College Football Playoff “VIP Experience” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Las Vegas Trip for 2 (Jan 24–26, 2027) — Airfare, 2 Hotel Nights, 2 Tickets to 2027 CFP Championship Game + Gift Package (ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-06",
    url: "https://collegefootballplayoff.com/sports/2026/8/11/vip-sweepstakes",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 905,
    title: "Sony Pictures “Movie Lovers” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Home-Theater Bundle — 75-Inch Sony BRAVIA 4K TV, Dolby Atmos Soundbar, PlayStation 5 Pro, $500 Fandango Gift Card, Blu-ray Player + Headphones (ARV $4,750); 50 US + DC, 18+ (Up to 4 Entries, 1 per Movie Page)",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://secure.sonypictures.com/sweepstakes/movies/movieloverssweepstakes/thesocialreckoning/",
    added: "2026-12-14",
  },
  {
    id: 906,
    title: "Taco Bell “Nacho Fries for Life” Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: $4,700 Taco Bell Gift Card Each — 1 Order/Week × 52 Weeks × 30 Years (Total ARV $23,500); 50 US + DC, 18+ (Free Taco Bell Rewards Membership; Free Mail-in AMOE Available, No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://www.tacobell.com/promotions/nacho-fries-for-life",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 907,
    title: "Cruises.com “Celebrity Xcel” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Puerto Plata & St. Maarten Cruise for 2, Veranda Stateroom Aboard Celebrity Xcel (Apr 4–11, 2027, Roundtrip Miami; ARV $4,500); US, 18+ (Free Cruises.com Account Required)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://idp.cruises.com/register",
    added: "2026-12-14",
  },
  {
    id: 908,
    title: "NCAA “Women’s Final Four” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2027 NCAA Women’s Final Four Trip for 2 to Columbus, OH (Apr 2 & 4, 2027) — 2 All-Session Tickets, 4-Night Hotel Stay + $500 Gift Card (ARV $4,000; Airfare Not Included); US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-01",
    url: "https://cloud.mail2.ncaa.com/championships?pageID=WFF27_ETW_SFMC",
    added: "2026-12-14",
  },
  {
    id: 909,
    title: "Coppola Diamond “Holiday Party” Sweepstakes",
    type: "sweepstakes",
    prizes: "20 Winners: $500 Visa/Mastercard/Amex e-Gift Card Each (Total ARV $10,000); US, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://coppolaholidayoffer.com/en/",
    added: "2026-12-14",
  },

  {
    id: 912,
    title: "JustMenacing “Choose Your Ride #7” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Choice of 1 of 7 Vehicles — incl. 2016 Lamborghini Huracán 610-4 (ARV $195,000), 2019 Lamborghini Urus ($150,000), 1967 Chevrolet Camaro SS ($100,000) — OR $100,000 Cash; 50 US + DC, 18+ (19+ AL/NE, 21+ MS; No Purchase Necessary, Free Mail-in AMOE + 10 Free Entries for Text-Alert Signup)",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://justmenacing.com/products/ol-bfcm4",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 913,
    title: "RestoMods RM36 “1970 Plymouth Road Runner + $50,000” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 1970 Plymouth Road Runner (ARV $100,000) + $50,000 Cash (Total ARV $150,000); 50 US + DC, 18+ (19+ AL/NE, Valid Driver’s License; No Purchase Necessary, Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2027-02-05",
    url: "https://restomods.com/",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 914,
    title: "SoFi “Down with Debt” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $100,000 Cash Paid into a SoFi Checking & Savings Account (Winner Must Have/Open Account Within 60 Days of Verification); 50 US + DC, PR + Territories, 18+ (No Purchase/Loan Necessary; Free Mail-in AMOE Available)",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.sofi.com/down-with-debt-sweepstakes/",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 915,
    title: "SoFi “From Student Debt, To All Set” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Payment of up to $100,000 Toward Your Primary Student Loan Balance, Paid Directly to Lender/Servicer (Capped at Balance); 50 US + DC + PR, 18+ (19+ AL/NE; Must Have an Existing Student Loan; No Purchase/Loan Necessary, Free Mail-in AMOE Available)",
    frequency: "Enter Once",
    ends: "2027-01-15",
    url: "https://www.sofi.com/StudentDebttoAllSet-Sweepstakes/",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 916,
    title: "Robby Layton RLN9 “2027 Ram Power Wagon + Forest River” Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 2027 Ram Power Wagon 2500 + 2021 Forest River Impression Travel Trailer (Total ARV $100,000; Cash Alternative = 1/3 of ARV); US, 18+ Excl. RI (No Purchase Necessary, Free Daily Online AMOE)",
    frequency: "Enter Daily",
    ends: "2027-01-13",
    url: "https://robbylayton.com/pages/amoe",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 917,
    title: "Corvette Grand Sport Dream Giveaway — 2017 Corvette Grand Sport Collector Edition",
    type: "sweepstakes",
    prizes: "Grand: 2017 Chevrolet Corvette Grand Sport Collector Edition + $24,000 Toward Federal Tax Withholding, OR $60,000 Cash Alternative (Total ARV $97,750); US + Canada Excl. Quebec, 18+ (No Donation Necessary, Free Mail-in Entry-Code Request)",
    frequency: "Enter Once",
    ends: "2027-01-14",
    url: "https://www.dreamgiveaway.com/dg/draw/220?promo=PL0926C2",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 918,
    title: "Maverik “Raptor Rampage” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Ford Raptor + $5,000 Check + up to $1,000 Travel/Accommodations for Pickup in Salt Lake/Davis County, UT (ARV approx. $75,000); 21 States Only — AZ, AR, CA, CO, ID, IA, KS, MI, MN, MO, MT, NE, NV, NM, ND, OK, OR, SD, UT, WA, WY — 18+ (19+ NE; No Purchase Necessary, Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2026-12-29",
    url: "https://maverik.com/sweepstakes/index.html",
    added: "2026-12-15",
  },
  {
    id: 919,
    title: "Flip It Factory FF#13 “Ashley” — Factory Five 1965 Cobra or $40,000 Cash",
    type: "sweepstakes",
    prizes: "Grand: Choice of Factory Five 1965 Cobra (ARV $60,000) OR $40,000 Cash Check; 50 US + DC, 18+ (No Purchase Necessary, Free AMOE 1/Day via Online Code Request + Mail-in Card)",
    frequency: "Enter Daily",
    ends: "2026-12-27",
    url: "https://flipitfactory.com/pages/current-giveaway",
    added: "2026-12-15",
  },
  {
    id: 920,
    title: "Kentucky Dream Giveaway #004 — 2019 Ford Raptor + Two Honda Dirt Bikes",
    type: "sweepstakes",
    prizes: "Grand: 2019 Ford F-150 Raptor + 2016 Honda CRF250R + 2022 Honda CRF450R (Combined ARV $50,000); US + DC, 18+ Excl. NY, FL, RI (No Purchase Necessary, Free Mail-in AMOE After Portal Registration)",
    frequency: "Enter Once",
    ends: "2027-01-09",
    url: "https://kentuckydream.com/pages/official-rules-for-giveaway-4",
    added: "2026-12-15",
  },
  {
    id: 921,
    title: "Locklab “Island Vacation” Sweepstakes",
    type: "sweepstakes",
    prizes: "8 Winners: Seabird Key Island Vacation Trip Each (ARV $3,125 Each; Total ARV $25,000); 50 US + DC, 18+ (19+ AL/NE; No Purchase/Prescription Necessary, Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.locklab.co/sweepstakes-rules",
    added: "2026-12-15",
  },
  {
    id: 922,
    title: "Abound Credit Union Personal Loan Sweepstakes",
    type: "sweepstakes",
    prizes: "25 Winners: $1,000 Cash Each (Total ARV $25,000; 5 Drawings/Month Sep 2026–Jan 2027); 50 US + DC, 18+ (No Purchase Necessary, Free Online Alternate Entry)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.aboundcu.com/sweepstakesalternateentry",
    added: "2026-12-15",
  },
  {
    id: 923,
    title: "Everyday Dose Holiday $10,000 Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Check (ARV $10,000; up to 15 Entries/Person); 50 US + DC, 18+ (19+ NE, 21+ MS; No Purchase Necessary, Free Mail-in AMOE Postmarked by Dec 30, 2026)",
    frequency: "Enter Once",
    ends: "2026-12-23",
    url: "https://www.everydaydose.com/pages/everyday-dose-10-000-sweepstakes",
    added: "2026-12-15",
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

        {/* TOP GUIDES STRIP */}
        <nav
          aria-label="Start with these guides"
          style={{
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: "10px",
            padding: "14px 16px",
            margin: "0 0 20px",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: "0.95rem", marginBottom: "8px" }}>
            New here? Start with these guides
          </div>
          <div style={{ display: "flex", gap: "8px 18px", flexWrap: "wrap", fontSize: "0.92rem" }}>
            <a href="/blog/how-to-win-sweepstakes-tips" style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}>
              How to Actually Win Sweepstakes
            </a>
            <a href="/blog/sweepstakes-scams-red-flags" style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}>
              Sweepstakes Scams: 7 Red Flags
            </a>
            <a href="/blog/i-won-20-jameson-instant-win-claim" style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}>
              I Won $20 on My Own Site
            </a>
            <a href="/blog" style={{ color: "#475569", fontWeight: 700, textDecoration: "none" }}>
              All guides &rarr;
            </a>
          </div>
        </nav>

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
          Listings last verified December 18, 2026. Always check the official rules on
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
