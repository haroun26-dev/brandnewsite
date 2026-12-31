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

// Listings verified December 31, 2026. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
const SWEEPSTAKES: Listing[] = [
// Listings verified December 31, 2026. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
  // ---- Instant Win Games ----

  {
    id: 1138,
    title: "Steamy Kitchen \u201c$10 PayPal Christmas Day Special\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Instant Winners: $10 PayPal Cash Each (Total $50; Spin the Prize Wheel Once Daily); US + Canada, 18+",
    frequency: "Enter Daily",
    ends: "2027-03-26",
    url: "https://steamykitchen.com/256090-10-paypal-christmas-day-special-instant-win.html",
    added: "2026-12-30",
  },

  {
    id: 1051,
    title: "Steamy Kitchen \u201c$10 PayPal Holiday Magic\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Instant Winners: $10 PayPal Cash Each (Total $50; Spin the Prize Wheel Once Daily, Bonus Spins for Referrals/Bonus Question); US + Canada, 18+",
    frequency: "Enter Daily",
    ends: "2027-03-19",
    url: "https://steamykitchen.com/256066-10-paypal-holiday-magic-instant-win.html",
    added: "2026-12-25",
  },

  {
    id: 1038,
    title: "Miller Lite Football 2026 Instant Win Game + Sweepstakes",
    type: "instant",
    prizes: "1,000 Instant Winners: $25 Venmo Payment Each + National Grand: Trip for 2 to a 2027/28 Regular-Season NFL Game \u2014 Airfare, 2 Hotel Nights, 2 Tickets + $250 Spending Money (ARV $3,067; Keyword Ticket Drawings Closed Nov 1 \u2014 Leave Keyword Blank for National Prizes); 50 US + DC Excl. ME, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.millerlitefootball.com/",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1022,
    title: "Coca-Cola 2026 Holiday Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "82,094 Instant Prizes: 70,000 \u00d7 Free 20 oz Coke Coupon, 10,000 \u00d7 Two AMC Black Tickets ($21), 1,840 \u00d7 $20 Disney Store Gift Card, 75 \u00d7 $25 and 7 \u00d7 $100 Coke Store Prepaid Cards, Mugs/Ornaments/Cards + Grand: 5-Day/4-Night Fairbanks, Alaska Trip for 2 \u2014 Flights, Hotel, Rental Car, Northern Lights/Chena Hot Springs + Snowmobile Tours (ARV $4,650); 50 US + DC, 13+ (Free Coca-Cola Account Required)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.coca-cola.com/us/en/offerings/holiday-sweeps",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1023,
    title: "Wonka Golden Ticket Sweepstakes",
    type: "instant",
    prizes: "Daily Instant Win: 4 \u00d7 Golden Ticket Experience Trip + 1,440 \u00d7 Wonka Factory Bundle Tote (ARV $55 Each) + Final Drawing: 1 More Trip \u2014 4 Days/3 Nights Las Vegas for Winner + up to 3 Guests, Airfare, 2 Hotel Rooms, 4 VIP Netflix House Tickets + $1,000 Check (ARV $9,000 Each; Total ARV $124,200; Claim Instant Wins in Same Session or Forfeited); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-07-31",
    url: "https://www.wonka.com/us/en/xp/golden-ticket/",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1024,
    title: "Burger King \u201cSnoopy\u2019s Holiday Hangout\u201d Instant Win Game",
    type: "instant",
    prizes: "Daily Instant Deals: Free Whopper Jr., Hershey\u2019s Sundae Pie, Soft Serve, Cheeseburger, Drink or 4-Pc Nuggets, or 10\u201350 Royal Perks Crowns (Food Prizes Need $3 Pre-Tax Purchase at Redemption; Deals Expire Day After Loading); 48 Contiguous US + DC, 18+ (19 AL/NE; Free Royal Perks Membership Required)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.bk.com/campaigns/holidayhangout",
    added: "2026-12-23",
  },

  {
    id: 1009,
    title: "CAFFPACK Rewards Instant Win Sweepstakes",
    type: "instant",
    prizes: "Instant-Win Crate Every Play: 10%\u201325% Off 5-Pack Codes, 50 \u00d7 FREE CaffPack 5-Pack ($35.95 Each), 10 \u00d7 Grand Theft Auto VI Digital Code ($79.99 Each) + 2 Xbox Series X Drawings ($799.99 Each); US Excl. FL/NY/DC, 18+ (Free Entry Option)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://crate.caffpack.com/",
    added: "2026-12-22",
  },

  {
    id: 1010,
    title: "Glen Moray \u201cClassic Round on Us\u201d Instant Win Promotion",
    type: "instant",
    prizes: "100 Instant Winners: $100 Gift Card Toward a Round of Golf Each (Total ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-06-30",
    url: "https://www.glenmoraygolf.com",
    added: "2026-12-22",
  },

  {
    id: 1011,
    title: "Cardbit \u201cDaily Spinner\u201d Instant Win Game",
    type: "instant",
    prizes: "Daily Spin per Unlocked Tier (6 Tiers): Trading-Card Prizes up to $100 Max ARV per Tier (Total Card-Prize Cap $4,900) or Sparks/XP; 50 US + DC, 18+ (19 NE, 21 MS; Free Account Required)",
    frequency: "Enter Daily",
    ends: "2027-06-27",
    url: "https://cardbit.com",
    added: "2026-12-22",
  },

  {
    id: 997,
    title: "Tostitos \u201cSuper Bowl Tickets for Life\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "10,001 Winners: Grand: 2 Super Bowl Tickets Every Year for Life Starting Super Bowl LXII in 2028 (ARV $1,000,000) OR $150,000 Cash Alternative + 10,000 \u00d7 $40 NFLShop.com eGift Cards via Platinum Codes in Specially Marked Bags (Total ARV $1,040,000; Free Mail-In AMOE Available, Travel Not Included); 48 Contiguous US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-05-04",
    url: "https://www.us-joy.com/tostitosbiggameticketsforlife",
    hot: true,
    added: "2026-12-21",
  },

  {
    id: 998,
    title: "World Mobile \u201cFestive Daily Drops\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "9 Winners: Grand: Trip for 2 to Siargao, Philippines (ARV up to $7,000) + 8 Instant Prizes up to $3,125 Total Including Smartphone up to $1,200, Edge Extender Prime ($965), Year of Travel eSIM Data ($600) + $100 Digital Gift Card; US Excl. NY/FL/RI Prize Eligibility, 18+ (Free Account Required)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://airnode.worldmobile.net/daily-drops",
    hot: true,
    added: "2026-12-21",
  },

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



// ---- Sweepstakes ----

  {
    id: 1139,
    title: "HowToo “Dream Build Giveaway”",
    type: "sweepstakes",
    prizes: "Grand Prize: Up to $150,000 — Up to $100,000 Toward Winner-Chosen Vehicle + Up to $25,000 Parts/Accessories + Up to $25,000 Installation/Customization; 4 Finalists: $5,000 HowToo Credit Each (Total Up to $170,000; Free Account Actions/Mail-in AMOE, No Purchase Necessary); 50 US, 18+ (Age of Majority)",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://howtoo.com/giveaway",
    hot: true,
    added: "2026-12-31",
  },

  {
    id: 1140,
    title: "T-Mobile Tuesdays Week #552 Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $27,000 Check + $11,571 for Taxes/Other Use (ARV $38,571); 20 First Prizes: $270 Check Each (Total ARV $43,971; Free Online AMOE or T-Life App, Not Both); 50 US + DC + PR + USVI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://amoe.tmt.t-mobile.com/",
    hot: true,
    added: "2026-12-31",
  },

  {
    id: 1141,
    title: "Joy Rewards “Trip to Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 2 Super Bowl LXI Tickets (Feb 14, 2027, Inglewood, CA), 3 Hotel Nights, Round-Trip Coach Flights for 2, Hotel/Game Bus, 2 Gift Bags + $750 Check (ARV Up to $13,450; Each Joy Coin = 1 Entry, Joy Rewards Account Required); 50 US + DC, 18+ (19 AL/NE)",
    frequency: "Enter Daily",
    ends: "2027-01-21",
    url: "https://www.us-joy.com/",
    hot: true,
    added: "2026-12-31",
  },

  {
    id: 1142,
    title: "Gambino’s “Trip to New Orleans” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to New Orleans Feb 5–9, 2027 — 4 Nights at The Blake Hotel, Balcony Parade Tickets Feb 6 & 7 with Meals, Ground Transportation + Round-Trip Coach Airfare Up to $1,000 Total or $1,000 Visa Gift Card (ARV $4,999; Free Entry Form = 25 Entries); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-20",
    url: "https://gambinos.com/pages/giveaway",
    added: "2026-12-31",
  },

  {
    id: 1143,
    title: "Marriott Bonvoy “Celine Dion Paris 2026–2027” Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: 2 Tickets to Celine Dion in Paris (May 2027) + 1-Night Hotel Stay for 2 at Le Méridien Paris Arc de Triomphe (ARV $1,521–$1,755 Each, Total $4,797; Airfare Not Included; Free Marriott Bonvoy Membership Required); 50 US + DC + Listed Countries, 18+",
    frequency: "Enter Once",
    ends: "2027-04-08",
    url: "https://www.joinmarriottbonvoy.com/CelineDionParis/EN-GB",
    added: "2026-12-31",
  },

  {
    id: 1144,
    title: "Chicago Bears App Scavenger Hunt Sweepstakes",
    type: "sweepstakes",
    prizes: "Daily Prizes Dec 28–Jan 3 (Total ARV $3,738.10): Dr Pepper 12-Packs/Cases, $230 Bears Pro Shop Gift Card, Autographed Gear + Final Day: 2 Tickets + Parking Pass for a 2027 Bears Home Game, Bears Jacket + 1-Year Dr Pepper Supply (ARV $1,129.48; Find/Tap Hidden Dr Pepper Can in Bears App Daily from 9 AM CT); US Excl. RI, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://links.chgobrs.com/p8NWu4",
    added: "2026-12-31",
  },

  {
    id: 1145,
    title: "Valvoline Instant Oil Change “Winter Visa Gift Card” Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: $500 Visa Gift Card Each (Total ARV $3,000; Pick Jacksonville, FL or Mooresville, NC Drawing Location; No Purchase/Visit Required); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://www.vioc.com/qas/cltgiveaway/",
    added: "2026-12-31",
  },

  {
    id: 1146,
    title: "Denver Broncos “Home Team Partner” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4 VIP Tailgate Passes + 4 Field-Level Tickets to Broncos vs. Chargers at Empower Field at Mile High (Jan 9 or 10, 2027) + 1 Autographed Jersey (ARV $1,250); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://web.witcontests.com/broncos/sweepstakes/win/home-team-partner-260803",
    added: "2026-12-31",
  },

  {
    id: 1147,
    title: "TestAce Giveaway: $250 and a Year of TestAce Pro",
    type: "sweepstakes",
    prizes: "4 Prizes (1 per App — Instagram, TikTok, YouTube, Facebook): $250 + 1 Year TestAce Pro Each (ARV $449 Each, Total $1,796; Comment on Giveaway Post + Free TestAce Account); 50 US + DC, 13+ (Under 18 Needs Parent/Guardian Permission)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://testace.org/giveaway/",
    added: "2026-12-31",
  },

  {
    id: 1148,
    title: "comfiroom January 2027 Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 1 comfiroom Single-Seat Home Theater Recliner of Choice (Simple or Classic Series), Worth Up to $899 (Gleam Entry Actions, Daily Return Entries); US, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://wn.nr/PErXjph",
    added: "2026-12-31",
  },

  {
    id: 1149,
    title: "Alaskan Seafood Guys “20 Person Seafood Boil” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 20 Person Seafood Boil Package — Shrimp, Snow Crab, Crab and Shrimp + Lobster Clam Bake Kits (ARV $625); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://app.viralsweep.com/sweeps/full/187dcd-243866",
    added: "2026-12-31",
  },

  {
    id: 1150,
    title: "ProAudioStar “Mackie CR8SBT Studio Subwoofer” Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Mackie CR8SBT Studio Subwoofer with Bluetooth (ARV $199.99); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://wn.nr/RzEChp8",
    added: "2026-12-31",
  },


  {
    id: 1125,
    title: "Adventure Canada \u201cWin an Expedition to Greenland and Labrador\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Category 5 Superior Balcony Cabin for 2 Aboard Ocean Victory, Greenland & Wild Labrador Sailing Sept 26-Oct 10, 2027 \u2014 Charter Flight Toronto to Kangerlussuaq, Taxes/Fees, Jacket, Permits, Meals, Excursions + Basic Wi-Fi (ARV $40,295; Travel to Toronto / Return from St. John\u2019s Not Included; Limit 1 Entry per Person/Email); Worldwide Excl. Quebec, 18+",
    frequency: "Enter Once",
    ends: "2027-05-31",
    url: "https://www.adventurecanada.com/registration/contest-enter-to-win-an-expedition-to-greenland-and-labrador",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1126,
    title: "K-LOVE \u201c30 Day Challenge $2,027 Weekday Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "20 Winners: $2,027 Digital Visa Gift Card Each, One Each Weekday Jan 4-29, 2027 (Total ARV $40,540; Limit 1 Entry per Person/Email, Winner Must Answer/Return Call Within 27 Minutes); US + DC Excl. NY and Territories, 18+",
    frequency: "Enter Once",
    ends: "2027-01-29",
    url: "https://www.klove.com/faith/30-day-challenge",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1127,
    title: "Bunkie Life \u201c2027 Epic Winter Contest\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: Choice of Bunkie Life Bunkie Kit \u2014 Haven Ultra with Loft (ARV $16,995), Rockwood 199 (ARV $16,995) or Hideaway 199 (ARV $16,495; Delivery/Permits/Foundation/Roofing/Labor Not Included; 1 Base Entry = 50 Entry Points, Bonus Activities Earn More); 48 Contiguous US + DC and Canada Excl. Quebec, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://contest.bunkielife.com/epic-winter-contest-2027",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1128,
    title: "Crayola \u201cTeachers\u2019 Lounge Makeover\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "24 Grand Winners: $4,000 in Walmart Gift Cards + $1,000 in Crayola Art Tools Each, Plus Virtual Designer Consultation, Walmart Associate Volunteers + Makeover Reveal Box (Gift Cards Must Be Used for the Lounge Makeover); US, 18+, Must Be an Active Educator",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://crayola-walmart-sweepstakes.squarespace.com/",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1129,
    title: "Taba\u00f1ero \u201cNational Hot Sauce Day\u201d Giveaway",
    type: "sweepstakes",
    prizes: "2,200 Mini Sampler Sets (4 Mini Bottles, ARV $10 Each) + 2 Merch Bundles (ARV $75 Each) + 1 Golden Ticket: 60 \u00d7 5 oz Bottles (Year of Hot Sauce) + Merch (ARV $500; Total Value $22,650; Drawings Jan 8, 15 and 22, Non-Winners Carry Forward); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-22",
    url: "https://tabanero.com/pages/national-hot-sauce-day",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1130,
    title: "KING\u2019S HAWAIIAN \u201cBest Slider In Football\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "40 Grand Winners: $500 Check Each (Total $20,000) + Weekly Prizes incl. Swag Boxes, Slider Slicers, Cutting Boards, Eli Manning Signed Football/Jersey/Bullhorn + Battery Grill (Cumulative ARV of All Prizes $49,665; One Current-Video Entry per Day); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.bestsliderinfootball.com",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1131,
    title: "Expedia Cruises \u201cCaribbean Cruise for Two\u201d Sweepstakes 2027",
    type: "sweepstakes",
    prizes: "1 Winner: 7-Night Caribbean Cruise for 2 (Standard Outside Stateroom, Most Onboard Meals/Activities/Entertainment Included) + Roundtrip Economy Airfare for 2 (Estimated Value up to $5,000 incl. Taxes/Fees/Port Charges; Limit 1 Entry per Person, Newsletter Signup on Form); US incl. Puerto Rico, Canada incl. Quebec and Mexico, 21+",
    frequency: "Enter Once",
    ends: "2027-12-01",
    url: "https://www.expediacruises.com/en-us/corporate/Contest",
    added: "2026-12-30",
  },

  {
    id: 1132,
    title: "Valpak \u201cPuppy Bowl\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "50 Winners: $100 e.l.f. Cosmetics Gift Card Each (Total ARV $5,000; Each Daily Entry Requires a Pet Photo + Title + Caption, Closes 8:00 AM ET Feb 15); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-15",
    url: "https://www.valpak.com/puppy",
    added: "2026-12-30",
  },

  {
    id: 1133,
    title: "Abe\u2019s \u201cGraduate Scholarship\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check for Graduate School Expenses (Total ARV $5,000; No Abe Loan Required); 50 US + DC, 18+, Enrolled in a Graduate Program at an Eligible US Title IV Institution (Excl. For-Profit) or Parent of Such a Student",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://abestudentloans.com/resources/scholarships/graduate-college-scholarship-sweepstakes-2026-27/",
    added: "2026-12-30",
  },

  {
    id: 1134,
    title: "Garden Tower Project \u201c12th Annual Garden Tower Giveaway\u201d",
    type: "sweepstakes",
    prizes: "258 Winners (Over $6,800 Total): 1 First Place Garden Tower 2 Family Bundle ($1,079) + 3 Live Plant Bundles + Composting Worms + Free Shipping, 7 Second Place Garden Tower 2 ($399) + Free Shipping + Live Plants Bundle, 250 Third Place $100 Garden Tower 2 Discount + Seed Packet + Seed-Saving Ebook; US and Canada Only",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://gt.gardentowerproject.com/annual-giveaway-2027/",
    added: "2026-12-30",
  },

  {
    id: 1135,
    title: "Maison Demain \u201cParis For Two\u201d Sweepstakes 2027",
    type: "sweepstakes",
    prizes: "1 Grand Winner: Round-Trip Economy Airfare for 2 from a Major Contiguous-US Airport to Paris, 3 Nights at a 4-Star Paris Hotel + L\u2019Ovale Diamond Pendant Necklace in 14K Gold, 1/4 Carat (Retail $775; Grand Prize ARV $4,400; Limit 1 Entry per Person/Email via Entry Popup on Sponsor Site); US 50 + DC 18+ (19 AL/NE, 21 MS), Canada incl. Quebec Age of Majority, UK and Mainland France 18+",
    frequency: "Enter Once",
    ends: "2027-05-30",
    url: "https://demaindiamonds.com/",
    added: "2026-12-30",
  },

  {
    id: 1136,
    title: "GFUEL \u201cNintendo Switch 2 Giveaway\u201d 2027",
    type: "sweepstakes",
    prizes: "10 Monthly Winners (1 per Entry Period): Nintendo Switch 2 Console + 2 Controllers Each (ARV $449.99 Each, Games Not Included; Limit 2 Entries per Person per Monthly Period, Entries Do Not Carry Over); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-08-27",
    url: "https://gfuel.com/pages/nintendo-switch-2-sweepstakes-entry-rules",
    added: "2026-12-30",
  },

  {
    id: 1137,
    title: "Taylor Guitars \u201cSigned Ben Harper Gold Label 512e\u201d Guitar Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: New Taylor Gold Label 512e Special Edition Acoustic Guitar Signed by Ben Harper (ARV $2,999; Entry Joins Taylor Insider Email List); 50 US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-26",
    url: "https://insider.taylorguitars.com/sweepstakes-us",
    added: "2026-12-30",
  },


  {
    id: 1111,
    title: "The Humiovi \u201c$5,000 Holiday Giveaway\u201d",
    type: "sweepstakes",
    prizes: "30 Winners: Sterling Silver Jewelry Prizes (Total ARV $5,000; No Purchase Necessary \u2014 Enter via Follow + Like + Comment on Instagram/TikTok/Facebook, Plus Free Website Bonus Entry); US, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://humiovisedona.com/giveaway",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1112,
    title: "The Points Guy \u201c1 Million Chase Ultimate Rewards Points\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 1,000,000 Chase Ultimate Rewards Points (ARV $15,000) + One-on-One Trip-Planning Session with Brian Kelly (ARV $1,000; Free Prizeo Entry = 2,500 Entries per Submission, Max 5,000 per Person, No Donation Necessary; Alternative Prize if No Eligible Chase Account); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-23",
    url: "https://www.prizeo.com/campaigns/the-points-guy/tpg-1millionchase-2026",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1113,
    title: "Charitybuzz \u201cWhat Would You Do With $10K?\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash by Electronic Transfer (ARV $10,000; Free Prizeo Entry = 2,500 Entries per Submission, Max 5,000 per Person, No Donation Necessary); 13+ Worldwide Excl. Cuba, Iran, Iraq, North Korea, Myanmar, Sudan, Syria and Quebec (Under 18 Needs Parent/Guardian Permission)",
    frequency: "Enter Once",
    ends: "2027-01-25",
    url: "https://www.prizeo.com/campaigns/charitybuzz/eif-10k-cash-2026",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1114,
    title: "Alltroo \u201cRally for a Getaway to Universal Orlando Resort\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Universal Orlando Trip for 4 \u2014 6 Nights at Loews Portofino Bay Hotel, 4 \u00d7 5-Day Park-to-Park Tickets incl. Epic Universe + Volcano Bay Day, 4 \u00d7 2-Park Express Unlimited Passes, $500 Universal Gift Card + up to $2,000 Airfare Voucher (Total ARV $11,500; Free Mail-In Entry for 2,500 Entries, Must Be Received by Jan 29, 2027, No Donation Necessary); US + Canada, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-22",
    url: "https://alltroo.com/rally/getaway-53/",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1115,
    title: "Road Ranger \u201cBig Game Ultimate Fan\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Super Bowl LXI Tickets ($12,000), 3 Hotel Nights ($1,800), Pregame Experience ($1,000) + $5,000 Cash (Total ARV $19,800; Enter in Person via QR Code at Participating Illinois Road Ranger Locations or Rewards App, Limit 1 per Day); US, 21+ with Valid Photo ID",
    frequency: "Enter Daily",
    ends: "2027-01-13",
    url: "https://roadrangerusa.com/sweepstakes",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1116,
    title: "Wise Snacks \u201cBig Game Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: PS5 Slim 1TB Console, EA Sports Madden NFL 27 for PS5, Turtle Beach Atlas 200 Headset + Insignia 55-Inch F50 4K Fire TV (ARV $1,129.96 Each, Total ARV $11,299.60; Limit 1 Entry per Person/Email); 48 Contiguous US + DC, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.wisegameday.com",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1117,
    title: "American Campus \u201c$5,000 Austin Basketball Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Cash by Check (Limit 1 Entry per Person, Online/Text/Mail-In); 50 US + DC Excl. FL, NY and RI, 18+, Must Be Enrolled at UT Austin for 2026-2027 Academic Year",
    frequency: "Enter Once",
    ends: "2027-03-03",
    url: "https://www.americancampus.com/ATX-Basketball-Giveaway-Entry",
    added: "2026-12-29",
  },

  {
    id: 1118,
    title: "Crayola \u201cCreativity Launches the Future\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Grand Winners: $500 in Crayola Art Supplies + Kennedy Space Center Visitor Complex Admission/VIP Experience Trip June 21-23, 2027 \u2014 Airfare, Ground Transport, Hotel + Meals near Merritt Island, FL (Total Value TBD in Rules; Limit 1 Entry per Person); US Excl. NY and FL, 18+, Must Be Elementary/Middle School Educator to Win",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.crayola.com/CreativityLaunchestheFuture",
    added: "2026-12-29",
  },

  {
    id: 1119,
    title: "Cheez-It \u201cCouch Committee Free Cheez-It for a Year\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "18 Weekly Winners: 1 Year of Cheez-It Crackers \u2014 24 \u00d7 12.4 oz Boxes via 2 Online Codes (ARV $120 Each, Total ARV $2,160; Vote on Weekly Debate Topic, Limit 1 Entry per Weekly Period, No Period Starting Dec 24); 50 US + DC, 18+",
    frequency: "Enter Weekly",
    ends: "2027-01-27",
    url: "https://www.cheezit.com/couchcommittee",
    added: "2026-12-29",
  },

  {
    id: 1120,
    title: "Melissa\u2019s Produce \u201cWin a Year of Melissa\u2019s Coffee\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2-Pack of Melissa\u2019s Coffee (Two 10 oz Whole-Bean Bags) Delivered Monthly for 12 Months + Free Coffee Tasting Guide for Entrants (Marketing Email Consent Required); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://lp.constantcontactpages.com/sl/KhCwsga/wincoffee",
    added: "2026-12-29",
  },

  {
    id: 1121,
    title: "Jam City \u201cWelcome to Hogwarts! Harry Potter: Hogwarts Mystery\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Hogwarts House Mascot Soft Toys, Large Hedwig Soft Toy, Mini Hogwarts Trunk, Triwizard Light-Up Cup + 100 In-Game Energy (MSRP $170), 27 Runner-Up: 100 In-Game Energy Each (MSRP $8; Limit 1 Entry per Person); US Excl. RI + Canada Excl. Quebec, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://jamcity.com/sweepstakes/harry-potter-hogwarts-mystery-welcome-to-hogwarts-sweepstakes/",
    added: "2026-12-29",
  },

  {
    id: 1122,
    title: "Fetch Play \u201cFive Million Points\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "500 Winners: 10,000 Fetch Points Each (Total Value approx. $5,000; Enter via Fetch Play Game Task in Fetch App or Free Mail-In Postcard, Limit 3 Entries Total per Person, Max 2 via Task); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://help.fetch.com/hc/en-us/articles/58397699164819-FETCH-PLAY-FIVE-MILLION-POINTS-SWEEPSTAKES-Sweepstakes",
    added: "2026-12-29",
  },

  {
    id: 1123,
    title: "BEHR \u201cRate & Win\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "1 Winner: $1,000 The Home Depot eGift Card (ARV $1,000; Enter by Rating/Reviewing a BEHR Product or Free Alternate Entry Form, Limit 1 Entry per Person/Email); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://spr.ly/6002RcD54",
    added: "2026-12-29",
  },

  {
    id: 1124,
    title: "Madison Creek Outfitters & Hari Mari \u201cHoliday Adventure Giveaway\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: $1,000 Madison Creek Outfitters Gift Certificate + $1,000 Hari Mari Gift Certificate (Total ARV $2,000; Limit 1 Entry per Person/Email, Marketing Emails from Both Brands); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-15",
    url: "https://madisoncreekoutfitters.com/pages/hari-mari-giveaway",
    added: "2026-12-29",
  },


  {
    id: 1096,
    title: "Robinhood \u201cMillion Dollar Drop\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $1,000,000, 10 Winners: $100,000 Each, 10,000 Winners: $100 Each ($3,000,000 Total Pool; Free AMOE Essay = 100 Entries per Unique Original Non-AI Essay, 500\u20135,000 Characters, Repeat with New Essays up to 100,000 Entries per Entry Period); 50 US + DC + AS/GU/MP/PR/VI, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://milliondollardrop.com",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1097,
    title: "Klapped Kustoms \u201cKK07\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2024 GMC 3500 (ARV $65,000) + $10,000 Cash Check (Total ARV $75,000; Free AMOE Once per Calendar Day, 100 Entries per Submission, 6,000-Entry Cap per Person); 48 Contiguous US + DC, 18+ (19 AL/NE, 21 MS), Canada Excl. Quebec Also Eligible per Rules",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://klappedkustoms.com/pages/amoe",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1098,
    title: "EV Auto Tesla Model 3 Giveaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2022 Tesla Model 3 (ARV $35,000) or Cash Alternative Equal to One-Third of ARV, Plus up to $1,000 Delivery/Travel (Free Entry Once per 24 Hours); US Excl. RI, MN, FL and NY, 18+ / Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-02-15",
    url: "https://www.evmerch.com/pages/fmoe",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1099,
    title: "Pork Rind Appreciation Day \u201cIt\u2019s Crunch Time 2027\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand: 12-Month Supply of Southern Recipe Small Batch Pork Rinds (ARV $395.28) + Choice of Championship-Game Trip for 2 to Atlanta Feb 13, 2028 \u2014 Airfare, 3 Nights Hotel, Ground Transport (Total ARV $39,170.03) or $10,000 Cash (Total ARV $10,395.28; 1 Initial + Social Entries + 1 Bonus per 24 Hours, Max 68); 45 Contiguous US States + DC Excl. FL, NY and RI, 21+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.porkrinds.com/pages/porkrindappreciationday",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1100,
    title: "BikersWin \u201cWin a Motorcycle\u201d Sweepstakes 2027",
    type: "sweepstakes",
    prizes: "1 Winner: New Motorcycle of Winner\u2019s Choice up to $20,000 (ARV Max $20,000, No Cash Alternative; Motorcycle License/Endorsement + Insurance Required to Take Delivery; Limit 1 Entry per Person for Entire Period); 50 US + DC, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-12-10",
    url: "https://bikerswin.com",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1101,
    title: "Ronbow Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: $10,000 Ronbow Store Credit Each (Total ARV $30,000; Limit 1 Entry per Person/Email for Entire Period, Ends Feb 28, 2027 or Third Drawing if Earlier); Alameda, Contra Costa, Marin, Monterey, Napa, San Benito, San Francisco, San Mateo, Santa Clara, Santa Cruz, Solano and Sonoma Counties, CA Only, 18+, Must Not Have Paid Ronbow for Products/Services",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://ronbow.com/holiday900",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1102,
    title: "Bandero Tequila New England \u201cBandero $10k Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash (Limit 1 Entry per Person/Email); CT, ME, MA, NH, RI and VT Only, 21+",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.bandero.com/bandero-ne-sweepstakes",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1103,
    title: "Aidan & Steve 12 Day Giveaway 2026/27",
    type: "sweepstakes",
    prizes: "$10,000 Prize Pool, Daily Drawings: PS5 Pro/GTA VI, Cash, Meta Ray-Ban Glasses, AirPods Pro, Nintendo Switch 2, iPad mini, MacBook Air, iPhone Duo and More + $1,500 Cash Grand Prize Drawn Jan 8, 2027 (Limit 1 Entry per Person, Counts for Remaining Daily Draws; Email + Mobile + Marketing-Text Consent Required); 18+ Where Permitted",
    frequency: "Enter Once",
    ends: "2027-01-07",
    url: "https://the12daygiveaway.com",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1104,
    title: "Titan Nutrition x Stamina Fitness \u201cNever Miss a Workout Again\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Stamina X Air Bike, X Fortress Power Tower, Two 50 lb Versa-Bell Adjustable Dumbbells, 36 lb Adjustable Kettlebell, Flat Bench, EVORoller Foam Roller + 1 Year of Titan Supplements and Shaker (ARV $6,035.39; Limit 1 Free Entry per Person); US Excl. NY, FL and RI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://titannutrition.net/pages/stamina-giveaway",
    added: "2026-12-28",
  },

  {
    id: 1105,
    title: "Collectr x TAG Holiday Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Pokemon 30th Celebration Mew G/RGB Rare English Card, TAG 10 GEM MINT Score 971 (ARV $6,000; Limit 1 Entry per Person, Follow Both Instagram Accounts + Tag 3 Users + Submit Form); 50 US + DC Excl. NY and FL, Canada Excl. Quebec, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://taggrading.com/enter",
    added: "2026-12-28",
  },

  {
    id: 1106,
    title: "Bloom \u201cTreat Yourself\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 in Visa Gift Cards (ARV $5,000; Single Online Entry, Multiple Emails/Identities Barred); 50 US Excl. RI + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://bloomnu.com/pages/treat-yourself-sweepstakes",
    added: "2026-12-28",
  },

  {
    id: 1107,
    title: "House of Known Golden Ticket Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Grand: 2 Hilary Duff Tour Tickets, Round-Trip Airfare, 1-Night Hotel, Ground Transportation/$100 Rideshare Voucher + Meet & Greet in US Concert City of Choice (ARV $1,450 Each), 12 Runner-Up: Home Fragrance Starter Kit (ARV $57.96 Each; Total ARV $7,945.52; Limit 1 Entry per Entrant); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-25",
    url: "https://houseofknown.com/pages/golden-ticket",
    added: "2026-12-28",
  },

  {
    id: 1108,
    title: "2027 AQS Quilters Grand Giveaway \u2014 Daytona Beach",
    type: "sweepstakes",
    prizes: "1 Winner: AQS Eastern Caribbean Quilt Cruise Double-Occupancy Inside Cabin ($2,104) + WonderFil Thread Bundles + Quilters Select Bundle ($1,200) + Panasonic Cordless Iron ($94.95) (Total ARV $4,932.55; Limit 1 Entry per Household/Email); Contiguous US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-13",
    url: "https://www.americanquilter.com/giveaway/2027-aqs-quilters-grand-giveaway-daytona-beach/",
    added: "2026-12-28",
  },

  {
    id: 1109,
    title: "Coral Gardeners \u201cTicket to Tahiti\u201d Golden Ticket Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Round-Trip Flights for 2 to Tahiti, Transfers to Mo\u2019orea, 7-Night Mo\u2019orea Stay in 2027 + 2 Coral-Gardening Tours/Workshops (ARV up to $10,000; One Free Entry, up to 5 Entries Total with Optional Coral Adoption); US Excl. FL, NY and RI, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://coralgardeners.org/pages/giveaway",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1110,
    title: "Colgate \u201cOptic Obsessed Holiday Beauty Box\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "250 Winners: Colgate Optic Obsessed Holiday Beauty Box \u2014 Optic White Pro Series Toothpaste and Toothbrush, EltaMD UV Daily Tinted Trial, EltaMD UV Skin Recovery Green Tint, PCA SKIN Triple Exfoliation Peel Pads (ARV $155 Each, Total ARV $38,750; Limit 1 Entry per Person/Email); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-06",
    url: "https://www.colgateopticobsessed.com/",
    added: "2026-12-28",
  },


  {
    id: 1081,
    title: "SITKA x Scout Campers Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Scout Camper SITKA Edition ($55,000; Used Photoshoot Unit, Truck Not Included), $2,500 SITKA Gift Card, Gozney Tread Peak Bundle ($1,239), MKC Culinary Set ($1,325), $1,000 Method Wheels Gift Card + Dometic CFX5 75DZ Cooler ($1,350; Total ARV $62,414; Limit 1 Entry per Person); US Excl. RI/FL/NY, 18+",
    frequency: "Enter Once",
    ends: "2027-02-07",
    url: "https://www.sitkagear.com/scout",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1082,
    title: "Wild Bear Nature Center 2027 Toyota Land Cruiser Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Adventure-Ready Premium Package 2027 Toyota Land Cruiser (Approx. $75,000) or $50,000 Cash (Subject to $210,000 Minimum Donation Proceeds, Otherwise Reduced Cash Prize per Rules; Donation Entries or Free Mail-In AMOE); 18+ / Age of Majority, Excl. WA",
    frequency: "Enter Once",
    ends: "2027-02-25",
    url: "https://www.tapkat.org/wild-bear-nature-center/r9j679",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1083,
    title: "Big Bag Outdoors BB7 2026 Phoenix 920 Bass Boat Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Phoenix 920 Elite X Bass Boat (ARV $60,000) or $50,000 Cash/Check Option (Purchase, Email Signup or Mail-In Entries \u2014 Mail-In Worth 50 Entries, Postmarked by Jan 14, 2027; Limit 250,000 Entries per Person); USA + Canada, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.bigbagoutdoors.com",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1084,
    title: "Dirt Dudes Project Ghost Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Polaris Xpedition (ARV $30,000) + 2026 EQ Outdoors Trailer (ARV $10,000; Max Total ARV $40,000; 1 Entry per $5 Purchase or Free Mail-In Postcard, Max 1,000 Entries per Person, Mail Received by Mar 8, 2027); 48 Contiguous US + DC, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://dirtdudesutv.com/pages/giveaway",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1085,
    title: "Microsoft Rewards Super Bowl LXI Getaway Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: 2 Tickets to Super Bowl LXI (Feb 14, 2027, SoFi Stadium) + $5,000 Prepaid Card Each (ARV $15,900 Each, $31,800 Total; Travel/Lodging Not Included Beyond Card; Redeem Rewards Points or Free Mail-In Card for 25 Entries; Free Microsoft Rewards Membership Required); 50 US + DC + Puerto Rico, Age of Majority",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.microsoft.com/rewards",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1086,
    title: "Kraft \u201cSingle Greatest Cheeseburger Call\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night Trip for 2 to Super Bowl LXI (Feb 14, 2027, Inglewood, CA) \u2014 Airfare, 3 Hotel Nights, 2 Tickets + $1,000 Check (ARV $11,150); First: Lifetime Kraft Singles as $3,000 Check; Second: $150 NFLShop.com E-Gift Card (Limit 1 Entry per Week, Max 16; Free TasteVIP Account + Weekly Question Required); 50 US + DC, 18+",
    frequency: "Enter Weekly",
    ends: "2026-12-31",
    url: "https://thesinglegreatestcall.com",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1087,
    title: "French Bee Airlines \u201c10 Amour Years\u201d Dream Trip Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Choice of Paris or Tahiti Trip for 2 \u2014 Round-Trip Premium Cabin Tickets (ARV up to $5,000), 4 Nights 4-Star Hotel (ARV up to $2,300) + Ground Transport (ARV up to $500; Total ARV up to $7,800; Limit 1 Entry Total, Mobile Verification Required, Valid US Passport Required to Win); 50 US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2027-01-07",
    url: "https://frenchbee10amouryears.brandmoverscf.com",
    added: "2026-12-27",
  },

  {
    id: 1088,
    title: "Visit Myrtle Beach \u201cMake Your Myrtle Moment\u201d NC State Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 5-Day/4-Night Oceanfront Myrtle Beach Stay for 2, 2 Tickets to Two Attractions/Theaters, $100 Food Credit + 4 Tickets to NC State Men\u2019s Basketball Non-Conference Game (ARV $3,500\u2013$4,000; Transportation Not Included; Limit 1 Entry per Person/Email); 50 US + DC, 25+",
    frequency: "Enter Once",
    ends: "2027-02-27",
    url: "https://www.visitmyrtlebeach.com/plan/contests/ncstate-wolfpack",
    added: "2026-12-27",
  },

  {
    id: 1089,
    title: "Kretschmar and Jewel \u201cFree Groceries for a Year\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: $6,000 in Jewel Gift Cards Each (Total Value $12,000; Limit 1 Entry per Person per Day); IL/IN/IA/WI Only, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-19",
    url: "https://www.atjewelosco.com/kretschmar",
    added: "2026-12-27",
  },

  {
    id: 1090,
    title: "Korbel Rodeo Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4 Tickets to a Houston Rodeo Show in March 2027 with Sponsor-Selected Airfare, Lodging + Local Transportation (ARV $3,000; Limit 1 Entry per Person per Day); 50 US + DC Excl. MD, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://freixenetmionettosweeps.com/rodeo",
    added: "2026-12-27",
  },

  {
    id: 1091,
    title: "Modelo \u201cHere for the Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "20 Winners: $500 Sponsor-Specified Gift Card Each (Total ARV $10,000; Limit 1 Entry per Person per Day); 21+ in AK/AL/AZ/CA/CO/GA/HI/ID/LA/MT/NV/NM/NC/OR/SC/TN/TX/UT/WA/WY Only",
    frequency: "Enter Daily",
    ends: "2027-03-31",
    url: "https://cbisweeps.com/herefortheholidays",
    added: "2026-12-27",
  },

  {
    id: 1092,
    title: "NASCAR Fan Rewards 2027 DAYTONA 500 Race Weekend Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4-Day/3-Night Trip for 2 to 2027 DAYTONA 500 Race Weekend (Feb 19\u201322, 2027) \u2014 Airfare, Hotel + Harley J\u2019s Access (ARV $4,032.78; Enter with Fan Rewards Points or Free Mail-In, 3 Entries per Mailed Entry); 50 US + DC + Canada Excl. Quebec, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://rewards.nascar.com",
    added: "2026-12-27",
  },

  {
    id: 1093,
    title: "NYX Professional Makeup \u201cHoliday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: NYX Holiday Kit \u2014 Advent Calendar, Eyeliner Trio, Blush/Highlighter Duo + Brow Kit (ARV $176 Each, Total $1,760; Registered nyxcosmetics.com Account Required); 50 US + DC Excl. Puerto Rico, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.nyxcosmetics.com/holiday-kit-sweepstakes.html",
    added: "2026-12-27",
  },

  {
    id: 1094,
    title: "Eddie Bauer 2026 Winter Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,500 Digital eddiebauer.com Gift Card (ARV $1,500; Up to 3 Entries via Email/SMS/Order Methods; Not Open to Current Eddie Bauer Email Subscribers per Rules); 50 US + DC Excl. RI/Territories, 18+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.eddiebauer.com/pages/2026-winter-sweepstakes",
    added: "2026-12-27",
  },

  {
    id: 1095,
    title: "Yamaha Home Audio Holiday 2026 Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: Yamaha R200ABL Hi-Fi Stereo Receiver (ARV $299.95 Each, Total $1,499.75; Free Yamaha Music ID Membership, Valid Gov ID + US Tax ID Required); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://usa.yamaha.com/audio/home-audio/explore/audioholics-sweepstakes/index.html",
    added: "2026-12-27",
  },

  {
    id: 1065,
    title: "Reel Chance Lake & Bay Boca Grande 21 + Chevy Silverado 2500 Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2024 Lake & Bay Boca Grande 21 Boat with Mercury 400R + Trailer ($110,000), 2024 Chevy Silverado 2500HD LTZ Crew Cab 4WD ($52,500) + Modifications ($17,500; Total ARV $180,000) or $100,000 Cash Alternative Paid Monthly Over 24 Months (Purchase Entries $1 = 1 Entry \u2014 Free Mail-In Postcard AMOE in Official Rules, Postmarked by Feb 10, 2027); US + Canada, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-02-10",
    url: "https://reelchance.us/pages/lake-bay-chevy",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1066,
    title: "TaxSlayer \u201cSlay Your Refund\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Winners (1 per Entry Period): $3,804 Check Each (Total ARV $57,060; Limit 1 Entry per Person for Entire Period, Non-Winning Entries Carry Forward; No Purchase, Tax Filing or Account Needed, Mail-In AMOE Available); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-04-15",
    url: "https://www.taxslayer.com/sweepstakes",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1067,
    title: "College Avenue Student Loans $10K Scholarship Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash by Check (Limit 1 Entry per Person for Entire Period; No Purchase, Payment or Financial Disclosure Necessary); 50 US + DC, 16+ and Enrolled in High School/Post-Secondary School or Parent/Legal Guardian of an Enrolled Student (Valid SSN Required)",
    frequency: "Enter Once",
    ends: "2027-05-31",
    url: "https://www.collegeave.com/promotions/10k-sweepstakes",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1068,
    title: "National Park Foundation \u201cShare the Experience\u201d Contest",
    type: "sweepstakes",
    prizes: "Judged Photo Contest, 17 Winners: Grand $10,000 Cash + 2-Night Historic Hotels of America Stay + 1-Year National Parks Pass and More; 4 Second $2,000 Cash + 2-Night Hotel + 1-Year Pass and More; 12 Third 1-Year National Parks Pass (Up to 50 Photo Submissions per Entrant, Photos Must Be Taken on Federal Lands/Waters); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.sharetheexperience.org/",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1069,
    title: "White Claw \u201cBring Flavor Home for the Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: $1,500 Electronic Gift Card for Food Delivery/Service Fees Each, Alcohol Excluded (Total ARV $7,500; Free White Claw Shore Club Membership Required, Limit 1 Prize per Household); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.whiteclaw.com/sweepstakes/wcholiday26",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1070,
    title: "Dr Pepper Kroger Holiday Giveaway",
    type: "sweepstakes",
    prizes: "Up to 14 Winners: $2,300 Kroger Gift Card Each (Total ARV $32,200; Limit 1 Entry per Person per Day, No Purchase Necessary); AZ, CA, CO, GA, IL, IN, KY, MI, OH, TX and WI Only, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.drpeppersweeps.com/holiday",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1071,
    title: "Regal Rewards \u201cAction Adventure New York\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to New York City \u2014 Roundtrip Flights, 3 Nights 4-Star Hotel with Daily Breakfast, Private 2-Hour Superhero-Inspired Stunts/Martial-Arts Masterclass, Aircraft and Space Museum + Skyscraper Experience Tickets, Fusion-Restaurant Dinner $100/Person (ARV $4,995; Up to 10 Entries/Day Combined \u2014 Free Email Entry in Official Rules, No Ticket Purchase Needed); 50 US + DC Excl. RI, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://www.regmovies.com/promotions/action-adventure-new-york-sweepstakes-rules",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1072,
    title: "Yuengling \u201cBring The Tailgate\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $2,000 Game Day Your Way Visa Gift Card + Remaining January Prize Pack: Yuengling Kan Jam, Grill, Kanga Cooler, Beanie + 4 Coolies (ARV $168; Earlier Period Packs Already Drawn; Limit 1 Entry Total for Entire Period); AL, AR, CT, DE, FL, GA, IL, IN, IA, KS, KY, LA, MD, MA, MI, MO, NJ, NY, NC, OH, OK, PA, RI, SC, TN, TX, VA, WV, WI, MS + DC Only, 21+",
    frequency: "Enter Once",
    ends: "2027-02-15",
    url: "https://www.yuengling.com/2026-tailgate-sweeps/",
    added: "2026-12-26",
  },

  {
    id: 1073,
    title: "UEFA \u201cCreate The Perfect Match\u201d Game",
    type: "sweepstakes",
    prizes: "Remaining Drawings: 2 Tickets to a 2026/27 UEFA Champions League League Phase/Knockout Play-Off Match Chosen by PepsiCo, Return Economy Flights for Winner + Guest + 1 Hotel Night (ARV Not Stated; Match the Pairs to Enter, Limit 1 Entry Total, Free MyUEFA Account Required); Worldwide Excl. Russia, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.uefa.com/uefachampionsleague/campaign/pepsilays-theperfectmatch/",
    added: "2026-12-26",
  },

  {
    id: 1074,
    title: "Bakers Narrows Lodge \u201cDeep Freeze Giveaway\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: Deep Freeze Fishing Package for 4 in Manitoba \u2014 4 Nights Deluxe Private Log Cottage, One 8-Hour Guided Ice-Fishing Day on Lake Athapapuskow with Gear + Hot Breakfast Daily (ARV USD $1,630; Travel to Flin Flon, Fishing Licences and Other Meals Not Included, Trip Feb\u2013Mar 2027, Passport Required); 50 US + DC + Canada Excl. Quebec, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://bakersnarrowslodge.com/giveaway/",
    added: "2026-12-26",
  },

  {
    id: 1076,
    title: "Anglotopia \u201cThe Great British Book Giveaway\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: Library of 25 British History/Culture Books (ARV About $700, No Cash Alternative; Bonus Entries Available; Entry Signs You Up for Anglotopia Daily Emails and Subscription Must Be Confirmed or Entry Does Not Count); US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-15",
    url: "https://anglotopia.net/anglophilia/anglophile-alert/great-british-book-giveaway-win-25-books/",
    added: "2026-12-26",
  },

  {
    id: 1077,
    title: "INSP \u201cStash of Cash\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $500 Visa Gift Card (Limit 1 Entry per Person per Day, Online Entry Only); 50 US + DC, 18+, Physically Located in US at Entry",
    frequency: "Enter Daily",
    ends: "2027-02-01",
    url: "https://www.insp.com/sweepstakes",
    added: "2026-12-26",
  },

  {
    id: 1078,
    title: "Cisco \u201c12 Days of Learning\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners: Voucher for One Cisco Associate-Level Certification Exam, 100% of Exam Fee (ARV Up to $300 Each, Up to $3,600 Total; Voucher Valid Until Jan 31, 2028); 18+, Excl. Quebec and Cuba/Iran/Syria/North Korea/Myanmar/Sudan",
    frequency: "Enter Once",
    ends: "2027-02-01",
    url: "https://learnwith.cisco.com/12-days-of-learning-giveaway.html",
    added: "2026-12-26",
  },

  {
    id: 1079,
    title: "Let's Get Posh \u201cI'm Dreaming of a Pink Christmas\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Le Creuset Shell Pink Christmas Collection + $100 Williams Sonoma Gift Card (ARV $480 Total); US",
    frequency: "Enter Daily",
    ends: "2027-01-25",
    url: "https://letsgetposh.com/giveaway/im-dreaming-of-a-pink-christmas-win-a-le-creuset-christmas-collection-100-gift-card/",
    added: "2026-12-26",
  },

  {
    id: 1080,
    title: "Lake Louisa Holiday Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "1 Winner: Two-Night Stay in CareFree Luxury Tent at Lake Louisa State Park, Clermont, FL (ARV $298, Lodging Only \u2014 Travel, Food and Park Admission Not Included; Reserve by Mar 1, 2027, Stay by Jan 5, 2028, Blackout Dates Apply; Limit 1 Free Entry per Person/Email per Day); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://lakelouisastatepark.com/holiday-sweepstakes/",
    added: "2026-12-26",
  },

  {
    id: 1052,
    title: "NHL All-Star Fan Vote Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to 2027 NHL All-Star Weekend \u2014 Roundtrip Coach Airfare, 3 Hotel Nights + Tickets to NHL All-Star Game and All-Star Skills (ARV $5,000; Submit up to 10 Player Ballots per 24 Hours, Ballot Earns Entries Only If at Least 1 Pick Is Named to a 2027 All-Star Team; Free NHL Account + GameZone Profile Required); 50 US + DC + Canada and Select Countries, Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://gamezone.nhl.com/en/games/fanvote",
    hot: true,
    added: "2026-12-25",
  },

  {
    id: 1053,
    title: "L.L.Bean \u201cAt The Mountain\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners (1 per Mountain Drawing): Four 2027/2028 Season Ski Passes to Ski Butternut (ARV $2,900), Bristol Mountain ($3,425) or ORDA Mountains ($4,976) + $500 L.L.Bean Gift Card Each (Total ARV $11,301; Limit 1 Entry per Person/Address/Email per Mountain Selection, Travel Not Included); 50 US + DC, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://llbeanatthemountain.com/",
    hot: true,
    added: "2026-12-25",
  },

  {
    id: 1054,
    title: "Regal \u201cJourney Beyond Arrakis\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Night Trip for 2 to Los Angeles for Dune: The Experience \u2014 Roundtrip Flights, Luxury Hotel, VIP Tickets, Private ATV Tour, VR Session, Warner Bros. Studio Tour + Griffith Observatory Tour (ARV $4,995; Up to 10 Entries/Day Combined \u2014 Free Email Entry in Official Rules, No Ticket Purchase Needed); 50 US + DC Excl. RI, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.regmovies.com/promotions/journey-beyond-arrakis-sweepstakes-rules",
    hot: true,
    added: "2026-12-25",
  },

  {
    id: 1055,
    title: "Crazy Mountain Film Festival Flyaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Boulder, CO for a Sundance Film Festival Event Jan 22\u201325, 2027 \u2014 Roundtrip Coach Airfare, 3 Hotel Nights, 2 Event Tickets + $200 Gift Card (Max ARV $4,500; 1 Online Entry + 1 Bonus Instagram Comment Entry, Max 2 Total); 50 US + DC, 21+ (Valid Photo ID Required)",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.crazymountain.com/pages/promotions",
    hot: true,
    added: "2026-12-25",
  },

  {
    id: 1056,
    title: "Crunchyroll \u201cWitch on the Holy Night\u201d Premiere Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: 2-Day/1-Night Trip for 2 to Los Angeles for the Witch on the Holy Night Premiere (Expected Jan 26, 2027) \u2014 Roundtrip Coach Airfare, 1 Hotel Night, Airport Transfers + 2 Premiere Tickets (ARV $4,000 Each; Limit 1 Entry per Person); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://witchontheholynightsweeps.com/",
    added: "2026-12-25",
  },

  {
    id: 1057,
    title: "Circle K \u201cTalk 2 Us\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "182 Winners: $100 Circle K Gift Card Each (Total ARV $18,200; Drawings About Every 4 Weeks; Enter via Store Survey Opt-In or Free Online AMOE Form Linked in Official Rules, Limit 1 Entry per Week); US, 18+",
    frequency: "Enter Weekly",
    ends: "2027-05-27",
    url: "https://www.circlek.com/talk2us",
    added: "2026-12-25",
  },

  {
    id: 1058,
    title: "Lexar x Sonix \u201cMake It Your Muse\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Make It Your Muse Kit \u2014 Apple iPhone 18 Pro 256GB Burgundy ($1,199.99), Lexar 1TB Muse Ultra-Slim Portable SSD ($399.99) + 3 Sonix Phone Cases of Winner's Choice ($120; Total ARV $1,719.98; Limit 1 Entry per Person, Bonus Actions on Gleam Page); US Excl. Territories + Canada Excl. Quebec, 18+",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://gleam.io/eBPSK/make-it-your-muse-lexar-x-sonix",
    added: "2026-12-25",
  },

  {
    id: 1059,
    title: "PowerNation \u201cWin New Wheels 2026\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,200 Gift Certificate for One Set of Wheels from The Wheel Group + The Wheel Group Brand Pack (ARV $100; Total ARV $1,300; 1 Standard Entry per Person/Email per Week + Daily Bonus Actions, Vehicle Details Required on Entry Form); 50 US + DC, Age of Majority",
    frequency: "Enter Weekly",
    ends: "2027-01-12",
    url: "https://thewheelgroup.powernationtv.com",
    added: "2026-12-25",
  },

  {
    id: 1060,
    title: "Dutch Bros Holiday Gift Card Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $500 Dutch Bros Gift Card Each (Total ARV $5,000; New App Users Only \u2014 Download Free Dutch Bros App and Register as New Dutch Rewards Member with Promo Code DUTCHMAS, Limit 1 Entry per Person); US incl. Territories, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.dutchbros.com/holiday-giveaway/",
    added: "2026-12-25",
  },

  {
    id: 1061,
    title: "PDQ \u201cUltimate Lightning Fan\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Tickets to Tampa Bay Lightning vs New York Islanders Jan 30, 2027, VIP Fan Experience, Official Lightning Jersey + Free PDQ for a Year (Total ARV $1,305; Online Entry Requires $20+ PDQ Rewards Purchase \u2014 Free Mail-In AMOE in Official Rules, Postmarked by Dec 31; Limit 1 Entry per Person); Florida Only, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.eatpdq.com/lightningsweepstakes2026",
    added: "2026-12-25",
  },

  {
    id: 1062,
    title: "TEAM Coalition / Houston Texans \u201cResponsibility Has Its Rewards\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: Responsible Fan for the Game Prize Pack of Houston Texans + Bud Light Branded Items (ARV $100 Each; Pledge Online to Enter, 1 Entry per Game, Max 10 Entries; Everyone Who Pledges at Stadium Kiosks Gets a Free Non-Alcohol Beverage); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2027-01-10",
    url: "https://teamcoalition.org/sweepstakes/nfl/houston-texans-registration",
    added: "2026-12-25",
  },

  {
    id: 1064,
    title: "Twisted Tea \u201cFootball Prize Pack\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Winners: Twisted Tea Football Prize Pack \u2014 Branded Jersey, Cooler, 4 Can Coolers, Grill Kit, Apron, Football + Bandana (ARV $330 Each; Limit 1 Entry per Person); CA, FL and TX Only, 21+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://sweepstakes.roundisnow.com/twistedteafootballprizepack26/",
    added: "2026-12-25",
  },

  {
    id: 1039,
    title: "Hodge Twins #34 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Ford Bronco ($69,749) + $10,000 Cash + One-Way Trip to Arkansas or Nevada to Pick Up Prize (Total ARV $81,749; Free Mail-In AMOE: 4x6 Postcard = 5,000 Entries, Limit 8 Postcards Postmarked by Jan 29 \u2014 See Official Rules); 48 Contiguous US Excl. NY/FL/AK/HI/DC, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-29",
    url: "https://www.officialhodgetwins.com",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1040,
    title: "NBA Super Fan Challenge 2026 Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: 6-Day/5-Night Trip for 2 to NBA All-Star 2027 in Phoenix \u2014 Airfare, Hotel + Tickets to Select Events incl. All-Star Game (ARV $10,000 Each; Complete 3 Weekly NBA App Activities for 1 Entry/Week, Max 5 Entries incl. Optional Video Bonus; Free NBA ID Required); 50 US + DC + Canada Excl. Quebec, Age of Majority",
    frequency: "Enter Weekly",
    ends: "2027-01-17",
    url: "https://www.nba.com/id",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1041,
    title: "Best Buy Gamers Ultimate PlayStation Setup Sweepstakes",
    type: "sweepstakes",
    prizes: "100 Winners: Grand: PS5 Slim 1TB + Wolverine DualSense Controller, 27-in PlayStation QHD Monitor, PULSE Elevate Speakers + PULSE Elite Headset (ARV $1,454.95) + 24 \u00d7 PS5 Slim 1TB ($649.99 Each) + 75 \u00d7 Wolverine DualSense Controller ($84.99 Each; Total ARV $23,428.96; Free My Best Buy Account or Mail-In AMOE); 50 US + DC + Puerto Rico, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://www.bestbuy.com/site/sweepstakes/playstation-sweepstakes/pcmcat1792422515711.c",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1042,
    title: "DUA Brand Christmas & New Year Grand Giveaways",
    type: "sweepstakes",
    prizes: "161 Winners: 26 \u00d7 5g 24K Gold Bullion Bar (2/Day Through Dec 30) + 3 \u00d7 1-Ounce 24K Gold Bar (Entries Dec 31\u2013Jan 2) + 132 DUA Gift Cards Worth $12,000 Total ($500\u00d74, $250\u00d78, $100\u00d740, $50\u00d780; Register Free for 5 Entries + 1 Daily Login Entry, Gold Values Not Stated in Rules); US, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://theduabrand.com/pages/how-to-enter-christmas-new-year-grand-giveaways",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1043,
    title: "Lotto.com Hawaii Trip Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 6-Night Ocean View Stay for 2 at Four Seasons Resort Oahu at Ko Olina (ARV Approx. $10,000; Up to 50 Entries/Day Combined \u2014 Free Entry Form Linked on Official Page, No Ticket Purchase Needed; Travel Within 6 Months of Notification); Eligible States Only (Void NY), 21+ (Free Lotto.com Account Required)",
    frequency: "Enter Daily",
    ends: "2027-01-25",
    url: "https://support.lotto.com/hc/en-us/articles/45806454167191-What-is-the-current-Lotto-com-Sweepstakes",
    added: "2026-12-24",
  },

  {
    id: 1044,
    title: "Quick Hit Slots Gift Card Giveaway",
    type: "sweepstakes",
    prizes: "17 Daily Winners: $2,000 Digital Visa Gift Card Each (Total $34,000; One Winner per Daily Period Through Jan 7 at 2:59 AM CT; Free Daily In-Game Entry at Level 2+ or Free Online Registration Form in Official Rules); 50 US + DC, 21+ (Quick Hit Slots Player ID Required)",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://quickhitslots.zendesk.com/hc/en-us/articles/44250402590743-Quick-Hit-Gift-Card-Sweepstakes-Official-Rules-December-2026-to-January-2027",
    added: "2026-12-24",
  },

  {
    id: 1045,
    title: "Topgolf Block Party Challenge Presented by Cash App Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 to Winner's Cash App Account or by Check if Unable to Receive via Cash App (ARV $5,000; Free Online Entry Form \u2014 No Topgolf Visit or Purchase Needed, Max 50 Entries per Person Total); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://topgolf.com/us/promo/block-party-challenge-presented-by-cash-app/enter/",
    added: "2026-12-24",
  },

  {
    id: 1046,
    title: "TCL CES 2027 TV Giveaway",
    type: "sweepstakes",
    prizes: "2 Winners: 65-in TCL QM8M TV (MSRP $2,999.99) + 65-in TCL QM6M TV (MSRP $1,299.99; Enter by Email Signup on Official CES Page by Jan 5 at 5:59 PM PT or Free Mail-In AMOE, Limit 1 Entry/Person); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://us.tcl.com/pages/ces",
    added: "2026-12-24",
  },

  {
    id: 1047,
    title: "Logitech G Snap & Grab Open World Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: Custom PS5 + ASTRO A50 X Headset (ARV $1,049.98) + 20 \u00d7 ASTRO A20 X Headset ($179.99 Each; Total ARV $4,649.78; Post Photo of What You're Playing on Your Gaming Setup with #SnapAndGrab + #Sweepstakes Tagging @LogitechG, or Email Entry \u2014 See Official Rules); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://gleam.io/t5hIu/snap-and-grab-open-world",
    added: "2026-12-24",
  },

  {
    id: 1048,
    title: "Winloot $10,000 Cash Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash by Check (Enter up to 3 Times/Day; Must Activate Confirmation Email to Be Eligible); US incl. DC + Canada/Australia/New Zealand/South Africa, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://www.winlootsweepstakes.com/sweeps/$10kcash-sweeps-wlsweeps",
    added: "2026-12-24",
  },

  {
    id: 1049,
    title: "Trolli 2026 Sour Sandworm Crawlers Sweepstakes",
    type: "sweepstakes",
    prizes: "2,200 Winners: Limited-Edition Bag of Trolli Sour Sandworm Crawlers Each (ARV $2.25 Each; Total ARV $4,950; Limit 1 Entry/Person, Type Form Manually \u2014 Autofill/Automated Entries Disqualified); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://airbaton.net/l/trollisweepstakes",
    added: "2026-12-24",
  },

  {
    id: 1050,
    title: "Universal Pictures Focker In-Law Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $150 Sur La Table Gift Card + $200 Visa Gift Card for Groceries (ARV $350; Limit 1 Entry/Day, up to 31 Total); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://cloud.email.universalpicturesathome.com/fockerinlaw_upheportal_sweeps_form",
    added: "2026-12-24",
  },

  {
    id: 1025,
    title: "Topgolf Pepsi Target Challenge Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Tickets to Super Bowl LXI on Feb 14, 2027 at SoFi Stadium + $5,000 Prepaid Card Toward Travel (Total ARV $10,000; Winner Arranges Own Travel; Free Online Entry, Up to 50 Entries Total); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.topgolf.com/pepsi",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1026,
    title: "Jackpot Party \u201cShopping Spree\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "22 Winners (1 per Day): $2,000 Shopping-Spree Credit Each for Light & Wonder Boutique Catalogue (Total ARV $44,000; No Cash Value, Unused Credit Forfeited; Free Online Form, Up to 50 Entries/Day); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://www.surveymonkey.com/r/JPSCxShoppingSpreeDec",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1027,
    title: "Eddie Bauer Adventure Club \u201cRed Rocks and Roam\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Vacation for 4 at Club Wyndham Moab, UT + $2,000 Airline Credit + $1,000 Prepaid Mastercard + $1,000 Eddie Bauer Gift Card (ARV up to $9,000) + 12 Monthly $750 and 52 Weekly $250 Prepaid Cards (Total ARV $25,945; One Registration = 50 Entries, Free AMOE Available); 50 US + DC + Puerto Rico, 28+",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://getaways.eddiebaueradventureclub.com/redrockandroam",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1028,
    title: "Coca-Cola 2027 DAYTONA 500 Flyaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Day/2-Night Trip for 2 to DAYTONA 500 on Feb 21, 2027 \u2014 Airfare, Hotel, 2 Race Tickets, VIP Raceday Experience + Driver Meet-and-Greet, $500 Prepaid Card + $350 Transportation Gift Card (ARV $4,730); 50 US + DC, 18+ (Free Coca-Cola Account Required)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://coca-cola.com/us/en/offerings/partners/nascar",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1029,
    title: "Regal Rewards \u201cFear of Superstitions Werwulf\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to New Orleans \u2014 Flights, 3-Night 4-Star Hotel with Breakfast, Private Swamp Boat Tour, Horseback Trail Ride, After Dark Tour, Dinner + $250 Spending Money (ARV $4,975; Free Email Entry Available, See Official Rules); 50 US + DC Excl. RI, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://rewards.regmovies.com/",
    added: "2026-12-23",
  },

  {
    id: 1030,
    title: "Chillhouse \u201cThe Chill Jackpot\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Final Entry Period: 5 Holiday Chill Grand Prizes \u2014 NYC Trip for 2 with Flights, Hotel, Chillhouse Soho Spa Service + Dinner (ARV $3,900 Each) + $500 Gift Cards (Receipt Upload or Free Mail-In Entry, 1 Entry per Entry Period); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-01-21",
    url: "https://www.chillhouse.com/win",
    added: "2026-12-23",
  },

  {
    id: 1032,
    title: "Prudential \u201cRock the Championship\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2 Tickets to College Football Playoff National Championship in Las Vegas on Jan 25, 2027 + $1,000 Travel Check (ARV $3,200) + 20 Instant-Win Prudential Prize Packs (ARV $200 Each; One Entry = Drawing Entry + Instant Play); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-02",
    url: "https://www.rockthechampionship.com/",
    added: "2026-12-23",
  },

  {
    id: 1033,
    title: "BHG \u201cWinner Wonderland\u201d Giveaway 2026",
    type: "sweepstakes",
    prizes: "31 Daily Winners, 1 Prize per Day: Remaining Prizes Include Ninja CREAMi ($383.99), Apple AirPods Pro ($249), Beis Carry-On Set ($376), Shark Air Styler ($399.99) and $250 Amazon Gift Card on Dec 31; 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://www.bhg.com/sweepstakes/entry?sweepId=wonderland2026-eo",
    added: "2026-12-23",
  },

  {
    id: 1034,
    title: "USCCA December 2026 Daily Giveaway",
    type: "sweepstakes",
    prizes: "Daily Drawings: At Least 1 Prize per Day, MSRP $500\u2013$1,900 Each (No Firearms/Ammo; Free AMOE Entry Form Linked \u2014 No Membership or Purchase Required); US + DC Excl. NY, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-01",
    url: "https://www.deltadefense.com/offers/no-purchase-necessary-giveaway-entry?tID=5cf58f09b8bf2&fID=623e04a9d1f8a",
    added: "2026-12-23",
  },

  {
    id: 1035,
    title: "InstaSteam Cruise Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 7-Night Cruise for 2, Standard Interior Cabin, Cruise Fare + Mandatory Taxes/Port Fees Included (ARV $1,000; Airfare to Port, Gratuities and Excursions Not Included; Free Entry Is Mail-In Only per Official Rules, Max 20 Entries); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.instasteampod.com/lowes/",
    added: "2026-12-23",
  },

  {
    id: 1036,
    title: "Michelob Ultra Slopeside 26-27 Sweepstakes",
    type: "sweepstakes",
    prizes: "Period 2 (Dec 1\u2013Feb 28): 10 Winners, Pair of Skis + Ski Suit Each (ARV $674 Each; Earlier Grand-Prize Period Ended Nov 30, Travel/Lodging Not Included); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://www.michelobultra.com/superioraccess/slopeside26",
    added: "2026-12-23",
  },

  {
    id: 1037,
    title: "Focus Features 2026 \u201cIn Focus\u201d Prize Pack Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Prize Pack \u2014 Werwulf Hat + Blanket, Obsession 4K DVD + Signed Vinyl, Sense and Sensibility Candle/Book/Scarf, Uprising Hoodie, Girls Like Girls Bracelets + Necklace, Elsinore Crewneck (ERV $514; Redeem by Jan 6, 2027 or Forfeited); 48 Continental US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.focusfeatures.com/sweepstakes/2026-in-focus-prize-pack-sweepstakes",
    added: "2026-12-23",
  },

  {
    id: 1012,
    title: "Philadelphia Eagles Super Bowl LXI Trip Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Super Bowl LXI in Inglewood, CA on Feb 14, 2027 \u2014 Round-Trip Coach Airfare, 3 Hotel Nights, Ground Transportation + 2 Game Tickets (ARV $15,000); US + DC Excl. NY/FL/RI, 21+",
    frequency: "Enter Once",
    ends: "2027-01-11",
    url: "https://forms.philadelphiaeagles.com/f/superbowllxisweepstakes",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1013,
    title: "Always Discreet Walmart Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Tickets to Super Bowl LXI on Feb 14, 2027 in Inglewood, CA + 3 Hotel Nights + $5,000 E-Check Toward Travel (ARV $12,950; Airfare Not Included, Free Email AMOE Available); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-22",
    url: "https://www.alwaysdiscreetwalmartsweepstakes.com/",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1014,
    title: "Hormel Foods \u201cProtein Fuels America Big Game\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Ultimate Football Watch Party \u2014 65-Inch TV, Watch-Room Makeover, Caterer, Decorations + $2,500 Cash, or $10,000 Cash Option (ARV $10,000) + 5 \u00d7 $500 and 100 \u00d7 $100 Gift Cards (Total ARV $22,500; Watch-Party Photo Required, Not Judged); 50 US + DC, 18+ (19 AL/NE)",
    frequency: "Enter Daily",
    ends: "2027-02-13",
    url: "https://www.proteinfuelsamerica.com/",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1015,
    title: "Casey\u2019s and Dr Pepper \u201cFansville Tuition\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: $20,000 Tuition Prize Each (Total $100,000; Free Email Entry Available, No Purchase Necessary); AR/IN/IL/IA/KS/KY/MI/MO/MN/NE/ND/OH/OK/SD/TN/TX/WI Only, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.kdppromotions.com/caseys",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1016,
    title: "smartwater \u201cElevation Summit\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: 4-Day/3-Night Trip for 2 to smartwater x Pvolve Event in Los Angeles \u2014 Airfare, Premium Hotel, 2 Event Tickets, Celebrity Meet-and-Greet, $200 Ground-Transportation Gift Card + $500 Spending-Money Check (ARV $5,000) + 20 First-Prize Event Tickets (Southern California ZIPs Only); 50 US + DC, 18+ (Free Coca-Cola Account Required)",
    frequency: "Enter Daily",
    ends: "2027-01-11",
    url: "https://www.coca-cola.com/us/en/offerings/smartwater/wellness-summit-pvolve-sweepstakes",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1017,
    title: "NOLA Culinary Delights 2027 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3 Nights at Warbler Hotel New Orleans + Meals for 2 at Eight New Orleans Restaurants + $500 Prepaid Visa Gift Card + Airport/Hotel Ground Transportation (Total ARV $4,025; Airfare Not Included, Travel Mar 7\u2013May 31, 2027); 48 Contiguous US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-24",
    url: "https://www.neworleans.com/cd27/",
    added: "2026-12-22",
  },

  {
    id: 1018,
    title: "Rold Gold \u00d7 2027 NHL Stadium Series Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Arlington, TX for 2027 Navy Federal Credit Union NHL Stadium Series on Feb 20, 2027 \u2014 Airfare, 2 Hotel Nights, 2 Game Tickets, Feb 19 Practice-Session Experience + $500 Check (ARV up to $3,700; Instagram Entry: Follow @rold.gold, Like + Comment); 50 US + DC, 18+ (19 AL/NE)",
    frequency: "Enter Once",
    ends: "2027-01-24",
    url: "https://www.instagram.com/rold.gold/",
    added: "2026-12-22",
  },

  {
    id: 1019,
    title: "SiriusXM \u201cPhoebe Bridgers The Lost Tour 2027\u201d Contest",
    type: "sweepstakes",
    prizes: "1 Winner: Round-Trip Coach Air for 2 to Miami, FL + 2 Hotel Nights + 2 Premium Tickets to Phoebe Bridgers Apr 24, 2027 at Kaseya Center + Autographed Vinyl (ARV $3,500); US + DC + Puerto Rico, 21+ (Current SiriusXM Subscriber on/before Dec 6, 2026 Required)",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.siriusxm.com/phoebebridgers2027",
    added: "2026-12-22",
  },

  {
    id: 1020,
    title: "RYZE \u201cVIP Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "18 Winners: Grand: Mushroom Hut Getaway for 2, 3 Nights + $2,000 Travel Allowance (ARV $3,565) + 2 \u00d7 Mini Fridge, 1-Year Supply + $500 Target Gift Card ($1,746 Each), 5 \u00d7 VIP Merch Box + 3-Month Supply, 10 \u00d7 Limited-Edition 12-Pack (Total ARV $8,382); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://shop.ryzesuperfoods.com/giveaway",
    added: "2026-12-22",
  },

  {
    id: 1021,
    title: "Reese Specialty Foods \u201cHoliday Getaway\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "1 Winner: Reese Specialty Foods Products, Apple MacBook Neo, Beis Carry-On Suitcase + Weekender Bag, Bagsmart Packing Cubes + Silk Eye Mask (ARV $1,098); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://reesespecialtyfoods.com/reese-holiday-getaway-sweepstakes/",
    added: "2026-12-22",
  },

  {
    id: 1000,
    title: "Athletic Brewing \u201cAthletic Adventure\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Trek FX+ 2 Midstep E-Bikes + $10,000 Travel Credit + 2 National Parks Passes, Helmets, Saddle Bags, Multi-Tool, Cooler + up to $200 Apparel (ARV $16,232.94); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://athleticbrewing.com/pages/athletic-adventure-sweeps",
    hot: true,
    added: "2026-12-21",
  },

  {
    id: 1001,
    title: "Cool Material \u201cGreat Escape\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4-Day/3-Night Costalegre, Mexico Stay for 2 + Airfare, Transfers, Meals + Curated Experience, Nixon Prize Pack ($565) + $500 Huckberry Code (Total Prize Value up to $10,000 per Official Page); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://app.viralsweep.com/sweeps/full/db14ad-243861",
    hot: true,
    added: "2026-12-21",
  },

  {
    id: 1002,
    title: "Garage Beer \u201cTickPick Sweeps 2027\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 TickPick Gift Card (ARV $10,000; No Alcohol Awarded); US, 21+",
    frequency: "Enter Once",
    ends: "2027-02-08",
    url: "https://drinkgaragebeer.com/tickpicksweeps2027/",
    hot: true,
    added: "2026-12-21",
  },

  {
    id: 1004,
    title: "Kosmos \u201cStargazing Escape\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: 3 Grand: 2 Nights (Sun\u2013Thu) Stargazing Villa for up to 2 + 2 Stargazing Tour Seats (ARV $1,448 Each) + 1 Second: Astro-Portrait Session for 2 + 2 Prints (ARV $449; Total ARV $4,793); US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://kosmosresort.com/",
    added: "2026-12-21",
  },

  {
    id: 1006,
    title: "Visit PA \u201cWinter Getaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Grand: 2-Night Stay at The Grandeur Estate, Greensburg, PA for 2 + Fallingwater Visit, 2 Tickets to a 2027\u201328 Steelers Game, Hall of Honor Museum Passes + Signed Steelers Merch + 2 Runners-Up: Signed Steelers Merch + PA Experience Tickets (ARV Not Stated; Airfare Not Included); US Excl. FL/NY/RI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://pagamedayforyinz.com/",
    added: "2026-12-21",
  },

  {
    id: 1007,
    title: "Crunch Fitness \u201cDecember\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners (1 per Participating Region): Free 1-Year Crunch Fitness Membership Each (ARV $500 Each; Total ARV $5,000); FL/GA/NC/TN/AZ/TX Participating Markets Only, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://info.crunch.com/seasonalsweeps",
    added: "2026-12-21",
  },


  {
    id: 991,
    title: "Gardenary \u201cDecember Giveaway 2026\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Klydell's Kitchen Garden \u2014 2 L-Shape Cedar Raised Beds + Cedar Raised Bed with Trim + Nicole Arch Trellis (ARV up to $4,974); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.gardenary.com/giveaway",
    hot: true,
    added: "2026-12-20",
  },

  {
    id: 984,
    title: "Demain \u201cParis for Two\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3 Nights at 4-Star Paris Hotel for 2 + Round-Trip Economy Airfare + L'Ovale 14K Gold Diamond Pendant Necklace (US ARV $4,400); 50 US + DC, 18+ (19+ AL/NE, 21+ MS; Also Canada/UK/France)",
    frequency: "Enter Once",
    ends: "2027-05-30",
    url: "https://demaindiamonds.com",
    hot: true,
    added: "2026-12-20",
  },

  {
    id: 992,
    title: "Seranova Beauty \u201cBFCM Cruise\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: $2,000 Holland America Line E-Gift Card Each (Total ARV $4,000); 50 US + DC, 18+ (Free Daily Entry Form, No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://tally.so/r/J11GYd",
    added: "2026-12-20",
  },

  {
    id: 986,
    title: "LASIK Vision Institute \u201cDecember LASIK\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Complimentary LASIK or PRK Procedure for Both Eyes + Lifetime Assurance Plan (ARV $4,000; Medical Candidacy Determined by Doctor); 50 US + DC Excl. RI, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.lasikvisioninstitute.com/sweepstakes/",
    added: "2026-12-20",
  },

  {
    id: 987,
    title: "Hill's \u201cPet of the Month\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "31 December Winners: Grand: Year of Hill's Pet Food \u2014 Booklet of 12 Coupons up to $150 Each (ARV $1,800) + 30 \u00d7 Pet Food Coupon up to $100; 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2026-12-31",
    url: "https://petofthemonth.hillspet.com/",
    added: "2026-12-20",
  },

  {
    id: 983,
    title: "Disney+ Perks \u201cStraight from the Set\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: Only Murders in London Prize Pack \u2014 Autographed Episode 601 Script, Charles Hat, Oliver Scarf, Teacup Set + More (ARV $220 Each; Total ARV $1,320); 50 US + DC, 18+ (Free Mail-In AMOE Available)",
    frequency: "Enter Daily",
    ends: "2027-01-19",
    url: "https://perks.disneyplus.com",
    added: "2026-12-20",
  },

  {
    id: 990,
    title: "Portland Gear \u201cHoliday Giveaway 2026\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Cascade Backpack, Carry-On, Check-In, Companion, Kit, Pouch, Bag Charm, Travel Wallet, Tech Organizer, Packing Cubes + Cloudburst Sweats (ARV $1,107); 50 US + DC, 18+ (Email Entry, Stay Subscribed Through Drawing)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://portlandgear.com/blogs/news/holiday-giveaway-2026",
    added: "2026-12-20",
  },

  {
    id: 995,
    title: "Ardene \u201c$1,000 Holiday Gift Card\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,000 Ardene Gift Card; 50 US Excl. RI + DC, 18+ (New Ardene Rewards Members Only, Free to Join; Existing Members Not Eligible)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://ardene.com/en-us/pages/contest?oc=US",
    added: "2026-12-20",
  },

  {
    id: 994,
    title: "tarte \u201cDecember Shape Tape A Day\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Up to 31 Winners: $140 tarte Electronic Gift Certificate for Shape Tape Each (Total ARV $4,340; Weekly Monday Drawings); 50 US + DC, 18+ (19+ AL/NE, 21+ MS; Text Signup Entry)",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://tarte.attn.tv/p/dc3/landing-page",
    added: "2026-12-20",
  },

  {
    id: 985,
    title: "Penguin Random House \u201cBanned Book Bundle\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Banned Book Bundle of 25 Kids' Titles Including Change Sings, Brown Girl Dreaming + Hair Love (ARV Not Stated); US, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://sites.prh.com/kids-banned-books-2026",
    added: "2026-12-20",
  },

  {
    id: 993,
    title: "C-A-L Ranch \u201cCarhartt Apparel\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $250 in Carhartt Apparel (ARV $250); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2026-12-31",
    url: "https://www.calranch.com/contests",
    added: "2026-12-20",
  },

  {
    id: 969,
    title: "Primals “Bora Bora” Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners (1/Monthly Round): 6-Day/5-Night Trip for 2 to St. Regis Bora Bora Resort, Airfare, Transfers, Daily Breakfast + $500 (ARV $11,425 Each; Total ARV $34,275); 50 US + DC, 18+ (19+ AL/NE; Free Daily Entry = 45 Entries)",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://primals.shop/pages/sweepstakes",
    hot: true,
    added: "2026-12-19",
  },

  {
    id: 970,
    title: "adidas “Anthony Edwards 3 Collectors' Experience” Sweepstakes",
    type: "sweepstakes",
    prizes: "5,800 Winners: 1,900 × Anthony Edwards 3 Fantastic 4 Shoes ($130) + 1,300 × Avengers Funko ($15) + 2,600 × Topps Marvel Promo Cards ($50; Total ARV $396,500); 50 US + DC, 13+ (Free Entry via Official Rules Page)",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://adidasxmarvel.com/official-rules",
    hot: true,
    added: "2026-12-19",
  },

  {
    id: 971,
    title: "DICK'S Credit Card “Ultimate Golf Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: 3-Night Trip for 2 to 155th Open, St. Andrews, Scotland, July 2027 + $500 DICK'S Card + $500 Mastercard Prepaid + $5,000 Tax Check (ARV $28,532) + 5 × $500 + 15 × $100 DICK'S Gift Cards (Total ARV $32,532); 48 Contiguous US + DC, Age of Majority (Free Mail-in Entry, 2 Entries/Mailing, No Limit)",
    frequency: "Enter Once",
    ends: "2027-01-09",
    url: "https://www.dickscreditcardsweeps.com/",
    hot: true,
    added: "2026-12-19",
  },

  {
    id: 976,
    title: "Avon “Your Year, Your Glow” Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: Avon Beauty Bundle, 24 Products, Skincare, Makeup, Fragrance + Jewelry (ARV $562 Each; Total ARV $2,248); 50 US + DC, 18+ (Click Sweepstakes Link on Avon Site)",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://www.avon.com",
    added: "2026-12-19",
  },


  {
    id: 978,
    title: "Pull-Ups “Ready When You Are” Potty Training Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners (3/Monthly Drawing): 3-Month Supply of Pull-Ups, ~360, + Huggies Large Pack (ARV $250 Each; Total ARV $5,250); 50 US + DC, 18+, Parent/Grandparent/Guardian of Child Under 5",
    frequency: "Enter Monthly",
    ends: "2027-05-31",
    url: "https://www.pull-ups.com/en-us/sweepstakes",
    added: "2026-12-19",
  },

  {
    id: 979,
    title: "SiriusXM “Alex Warren 2027 Tour” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: VIP Trip for 2 to Alex Warren in Orlando, FL, Apr 10, 2027, Airfare, 2-Night Hotel + Early Entry VIP Packages (ARV $3,500); US/DC/PR, 21+, Active SiriusXM Subscriber/Trial as of Dec 15, 2026",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.siriusxm.com/alexwarrentour",
    added: "2026-12-19",
  },

  {
    id: 980,
    title: "USA TODAY “Gas Card” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $250 Gas Card (ARV $250); 48 Contiguous US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2026-12-31",
    url: "https://usatoday.gannettcontests.com/Gas-Card/",
    added: "2026-12-19",
  },

  {
    id: 981,
    title: "White Claw Hard Seltzer SURGE “Rideshare” Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: Grand: $2,000 Rideshare e-Gift Card + 8 × $200 Rideshare e-Gift Cards (Total ARV $3,600); 50 US + DC, 21+ (Free Shore Club Membership Required)",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.whiteclaw.com/sweepstakes/wcsurgeride27",
    added: "2026-12-19",
  },

  {
    id: 982,
    title: "Golf Stay and Plays “Ultimate Streamsong Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night Streamsong Golf Trip for 2, Rounds + Lodging, Cobra Driver, YETI Tumbler, Golf Pride Grips + $200 Ship Sticks Card (Value $4,000); US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://golfstayandplays.com/trip-ideas/",
    added: "2026-12-19",
  },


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
          Listings last verified December 31, 2026. Always check the official rules on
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
