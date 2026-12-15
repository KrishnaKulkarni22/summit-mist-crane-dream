export type Domain = "subsurface" | "surface" | "air" | "amphib" | "sensor";
export type Confidence = "signed" | "reported" | "model";
export type View = "slate" | "yards" | "uncrewed" | "rules" | "history";

export type Phase = { when: string; text: string };
export type Source = { label: string; url: string };

export type Programme = {
  id: string;
  name: string;
  domain: Domain;
  count: string;
  stage: string;
  confidence: Confidence;
  window: string;
  /** Inclusive year span drawn on the horizon, when a public window exists. */
  from?: number;
  to?: number;
  contingent: string;
  phases: Phase[];
  note: string;
  sources?: Source[];
};

export const DOMAINS: { id: Domain | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "subsurface", label: "Subsurface" },
  { id: "surface", label: "Surface" },
  { id: "air", label: "Air" },
  { id: "amphib", label: "Amphibious" },
  { id: "sensor", label: "Sensors" },
];

export const DOMAIN_LABEL: Record<Domain, string> = {
  subsurface: "Subsurface",
  surface: "Surface",
  air: "Air",
  amphib: "Amphibious",
  sensor: "Sensors",
};

/** The 23 Sep 2026 list, in the order it was written. */
export const PROGRAMMES: Programme[] = [
  {
    id: "p75i",
    name: "P75(I) SSK",
    domain: "subsurface",
    count: "6 boats · MDL + TKMS",
    stage: "CCS, not signed",
    confidence: "reported",
    window: "2033–38 if signed in 2026",
    from: 2033,
    to: 2038,
    contingent: "Seven-year first-boat clause. Kalvari took twelve to the first and nineteen to the sixth.",
    phases: [
      { when: "Closed", text: "Concept design 31 Aug 2025. Cost negotiation 16 Jan 2026. Finance Ministry clearance 28 May 2026. Navantia is out; TKMS is the only compliant bidder." },
      { when: "Open", text: "Cabinet Committee on Security has not signed. The German envoy has said “within a month” more than once. As of 28 Sep 2026 the contract is still not public." },
      { when: "+7 years", text: "First boat is contractual seven years after signature, then about one a year. A late-2026 signature is a 2033 boat, then 2034 through 2038. Induction can lag delivery." },
      { when: "Kalvari", text: "P75 was signed in Oct 2005. Kalvari commissioned Dec 2017. Vagsheer, the sixth, commissioned 15 Jan 2025. Treat seven years as a floor." },
    ],
    note: "Fuel-cell AIP. Indigenous content stepped from roughly 45% to 60% in the reported terms. This line does not, by itself, cover the boats ageing out in the same decade.",
  },
  {
    id: "p75add",
    name: "Additional Scorpenes",
    domain: "subsurface",
    count: "3 boats · MDL + Naval Group support",
    stage: "Modified proposal to CCS",
    confidence: "model",
    window: "Lead ~2033–34 if signed in 2027",
    from: 2033,
    to: 2034,
    contingent: "No contract clock has started. A roughly six-year lead-boat estimate only applies after a contract; follow-on dates are not public.",
    phases: [
      { when: "13 Jul 2023", text: "The Defence Acquisition Council granted Acceptance of Necessity for three additional Scorpenes under Buy (Indian), to be built by MDL. AoN is an acquisition step, not contract approval." },
      { when: "13 Oct 2026", text: "Hindustan Times reports a modified proposal is being put before CCS, at an estimated ₹33,000 crore. CCS clearance and a signed contract have not been publicly confirmed." },
      { when: "Model", text: "ThePrint reported in July 2025 that the proposed schedule was 72 months per submarine and that at least six years would pass before a new boat is delivered. A 2027 signature therefore suggests a lead boat around 2033–34; this is a scenario, not an official delivery window." },
    ],
    note: "A possible bridge for conventional submarine numbers while P75(I) remains a separate six-boat AIP programme. Higher indigenous content was stated in the 2023 AoN; specifications and delivery dates remain uncontracted.",
    sources: [
      { label: "Ministry of Defence · DAC AoN, 13 Jul 2023", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1939178&lang=2&reg=3" },
      { label: "Hindustan Times · CCS proposal, 13 Oct 2026", url: "https://www.hindustantimes.com/india-news/indian-navy-scorpene-kalvari-class-three-more-submarines-proposal-modi-government-rs-33000-crore-indian-ocean-101791851908321.html" },
      { label: "ThePrint · six-year delivery estimate, 9 Jul 2025", url: "https://theprint.in/defence/nod-for-additional-scorpene-submarines-still-awaited-navy-mazagon-dockyard-ltd-in-limbo/2684757/" },
    ],
  },
  {
    id: "p77",
    name: "SSN · Project 77",
    domain: "subsurface",
    count: "2 reported in build of 6 · ~10,000 t",
    stage: "Reported in build",
    confidence: "reported",
    window: "First boat, late 2030s",
    from: 2036,
    to: 2042,
    contingent: "Reactor, yard capacity at Vizag, and the SSBN line sharing the same campus.",
    phases: [
      { when: "Oct 2024", text: "CCS cleared the first two boats. The Navy’s longer requirement is six. Cost band cited around ₹40,000 crore for the pair, including the new industrial set-up; the six-boat talk is far larger." },
      { when: "Dec 2026 · reported", text: "The Navy Chief was reported as saying that two nuclear-powered attack submarines are under construction. No official public milestone identifies a keel, hull number or construction date, so this tracker records it as attributed reporting rather than a released programme schedule." },
      { when: "Late 2030s", text: "First boat in service is the repeated claim. One 2026 account puts launch near 2036 and commissioning a few years after. The bar is that band, not a contract date." },
    ],
    note: "Displacement has been described near 10,000 tonnes, with a ~190–200 MWe reactor shared in spirit with the S5 work. Vertical tubes for conventional long-range weapons are part of the public sketch. That fit is not a released Navy specification.",
    sources: [
      { label: "Navy Chief report · two SSNs under construction, 11 Dec 2026", url: "https://shanmugamiasacademy.in/public/current-affairs/3455" },
      { label: "The New Indian Express · first SSN expected 2036–37, 2 Dec 2024", url: "https://www.newindianexpress.com/amp/story/india/2024/Dec/02/deal-to-procure-26-rafale-m-jets-three-scorpene-submarines-expected-to-be-inked-next-month-navy-chief" },
    ],
  },
  {
    id: "arihant-ssgn",
    name: "Arihant-derived SSGN",
    domain: "subsurface",
    count: "6 boats reported · ~6,000–7,000 t",
    stage: "Reported plan · not cleared",
    confidence: "reported",
    window: "No public delivery schedule",
    contingent: "A reported plan to adapt the Arihant/S4 line for conventionally armed nuclear-powered guided-missile submarines. Neither an approval nor a production timetable has been publicly released.",
    phases: [
      { when: "12 Dec 2026 · reported", text: "IDRW reported that the Navy is evaluating six Arihant-derived SSGNs, potentially using a mature S4-family hull and reactor arrangement. The report does not establish a signed programme, a final configuration, or whether later Arihant-line boats would be converted." },
      { when: "Open", text: "No Ministry of Defence or Indian Navy release has confirmed the count, mission fit, funding, or construction sequence. This is separate from the two cleared Project 77 SSNs and should not be read as an order." },
    ],
    note: "Placed on the slate because the reported six-boat concept is material to the 2030s undersea picture; it remains a reported plan, not a funded programme.",
    sources: [
      { label: "IDRW · Arihant-derived SSGN report, 12 Dec 2026", url: "https://idrw.org/indian-navy-six-arihant-derived-ssgn-submarines-ssn-programme/" },
    ],
  },
  {
    id: "lcu",
    name: "LCU Mk V",
    domain: "amphib",
    count: "6 craft · ~1,500 t",
    stage: "RFI, Sep 2026",
    confidence: "model",
    window: "Lead, early 2030s",
    from: 2032,
    to: 2036,
    contingent: "RFI is not an RFP. A slow CNC pushes the whole class right.",
    phases: [
      { when: "Sep 2026", text: "RFI to Indian yards for a successor to the Mk IV. Public sketch: about 1,500 tonnes, 15 knots, 4,500 nautical miles, four tanks, four BMP-2s and 190 troops." },
      { when: "Model", text: "No RFP and no yard. If a contract lands around 2028–29, a lead craft in the early 2030s is the working band. These are short builds compared with a frigate; the wait is the file, not the steel." },
    ],
    note: "Sits under the LPD problem. A landing dock without its craft, or craft without a dock, is half an amphibious group.",
  },
  {
    id: "lpd",
    name: "LPD",
    domain: "amphib",
    count: "4 ships · ~32,000 t class",
    stage: "RFP issued · bids awaited",
    confidence: "model",
    window: "Lead, mid-to-late 2030s",
    from: 2035,
    to: 2041,
    contingent: "The RFP moves the file beyond AoN; no construction contract or delivery schedule is public.",
    phases: [
      { when: "2021", text: "RFI for four through-deck landing platform docks from Indian yards. Public displacement figures cluster near 32,000 tonnes. They are not stable." },
      { when: "19 Oct 2026", text: "The Vice Chief of the Naval Staff said the RFP for four LPDs went to shortlisted shipyards the previous week. Bids are now awaited. The programme is planned around integrated full-electric propulsion." },
      { when: "Model", text: "The mid-to-late 2030s lead-ship band assumes a contract before 2028 and 6–8 years to build the first ship. The RFP does not set a delivery date; later contracting would move the estimate." },
    ],
    note: "This is the hull the LCU Mk V, the naval helicopters and a future carrier air group all assume somebody else has ordered.",
    sources: [
      { label: "Business Standard · VCNS briefing, 19 Oct 2026", url: "https://www.business-standard.com/amp/external-affairs-defence-security/news/naval-platforms-worth-2-41-trn-accorded-aon-rfp-out-for-four-lpds-vcns-126101900918_1.html" },
      { label: "The Tribune · RFP for four amphibious warships", url: "https://www.tribuneindia.com/news/defence/indian-navy-invites-bids-for-4-amphibious-warships/" },
    ],
  },
  {
    id: "p17b",
    name: "P17B",
    domain: "surface",
    count: "7 frigates · ~₹70,000 cr",
    stage: "Final bidding · two-yard model reported",
    confidence: "reported",
    window: "Lead 2035–37 · class ~2043",
    from: 2035,
    to: 2043,
    contingent: "The RFP is out and responses are awaited. A signed contract, not the RFP, starts the construction timeline.",
    phases: [
      { when: "16 Sep 2026", text: "RFP issued to Category A yards: MDL, GRSE, GSL, CSL. Seven next-generation frigates. The older “RFP in the first half of 2027” line is dead." },
      { when: "19 Oct 2026", text: "The Vice Chief of the Naval Staff confirmed that responses to the next-generation frigate RFP are awaited. The procurement is still at the bidding stage." },
      { when: "26 Nov 2026 · reported", text: "ETDefence described P17B as in final bidding under a two-yard model, with L1 selection reported for March 2027 and a target contract in March 2028. Those are attributed targets, not an award." },
      { when: "UNICORN mast · reported", text: "The Navy Chief said the service is pursuing an initial eight Japanese-designed UNICORN integrated communications masts through BEL, with a case hoped to conclude in early 2027. Reporting identifies the seven P17B frigates as likely first recipients, with an eighth system potentially for test or reserve; neither allocation nor fit is yet a signed P17B specification." },
      { when: "Model", text: "The reported March 2028 contract target is later than the earlier late-2027 hope. The Navy has not published a binding award timetable." },
      { when: "2029–30", text: "First steel, using three years from RFP as the average. Design freeze and long-lead items sit in the gap." },
      { when: "2035–37", text: "Lead ship. P17A check: contract Feb 2015, Nilgiri delivered Dec 2024. Follow-on build time fell from about 93 months toward 80. Seven hulls at a 12–18 month drumbeat close near 2041–43." },
    ],
    note: "Follow-on to the Nilgiri class. More cells, better signature, strike plus area air defence plus ASW, in the public description. The UNICORN integrated mast is a likely fit in reporting, not a confirmed P17B contractual item. Foreign content in weapons and sensors can still stall an Indian hull.",
    sources: [
      { label: "Business Standard · VCNS briefing, 19 Oct 2026", url: "https://www.business-standard.com/amp/external-affairs-defence-security/news/naval-platforms-worth-2-41-trn-accorded-aon-rfp-out-for-four-lpds-vcns-126101900918_1.html" },
      { label: "ETDefence · P17B final bidding, 26 Nov 2026", url: "https://defence.economictimes.indiatimes.com/news/military-systems/indian-navy-advances-7-stealth-frigate-plan-to-final-bids/136185308?frmsrc=amp_news" },
      { label: "Naval News · UNICORN mast report, Dec 2026", url: "https://www.navalnews.com/news-naval/2026/12/indian-navy-unicorn-masts-rules-out-mogami-frigates" },
      { label: "PIB · India–Japan UNICORN co-development MoI, 15 Nov 2024", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073843&lang=2&reg=48" },
    ],
  },
  {
    id: "p15c",
    name: "P15C",
    domain: "surface",
    count: "4 destroyers · ~₹50,000 cr",
    stage: "Pre-RFP",
    confidence: "model",
    window: "Lead 2036–38",
    from: 2036,
    to: 2042,
    contingent: "RFP was “within a year” of July 2026. It is not out.",
    phases: [
      { when: "10 Jul 2026", text: "NDTV: four next-generation destroyers, RFP expected within a year, construction about three years after the RFP. Same internal-consultation pile as P17B was, except P17B has since moved." },
      { when: "Model", text: "RFP in 2027, steel near 2030, lead ship 2036–38 on the 6–8 year rule. Four ships close in the early 2040s if the drumbeat holds." },
    ],
    note: "The bridge between the Visakhapatnam class, which is complete, and P18. P18 is a mid-2040s conversation. Part of why this file exists: the Ukrainian plant that fed earlier destroyer turbines is gone.",
  },
  {
    id: "rafale",
    name: "Rafale Marine",
    domain: "air",
    count: "26 · 22 single-seat, 4 trainers",
    stage: "Contract, 28 Apr 2025",
    confidence: "signed",
    window: "2028–31",
    from: 2028.5,
    to: 2031,
    contingent: "The only item on this list with a signed delivery clock. Vikrant’s air wing still depends on it arriving.",
    phases: [
      { when: "28 Apr 2025", text: "Inter-governmental agreement, about ₹64,000 crore. Weapons, training, simulator, performance-based logistics, and room to integrate Indian weapons such as Astra." },
      { when: "Contract", text: "Deliveries begin 37 months from signature and complete in 66 months. That is mid-2028 through early 2031. The Navy chief, in Dec 2025, put the first four by 2029 and the rest through 2030–31. Both lines are on the card; the contract is the harder one." },
      { when: "Not ordered", text: "Talk of 31 more, to reach the old 57-jet MRCBF number, is not a contract. It is not on the bar." },
    ],
    note: "Ski-jump, arrestor recovery. The four twin-seaters are trainers and are not carrier-compatible. French Navy jets are the expected bridge for pilot training before Indian aircraft arrive.",
  },
  {
    id: "ngc",
    name: "NGC",
    domain: "surface",
    count: "8 corvettes · GRSE 5, GSL 3",
    stage: "Contracts signed · 2 Nov",
    confidence: "signed",
    window: "First ship target 2030 · class schedule open",
    from: 2030,
    to: 2036,
    contingent: "The contracts were signed on 2 Nov 2026. The reported combined value of ₹53,866.50 crore still awaits a directly linked official MoD or shipyard release.",
    phases: [
      { when: "Jun 2022", text: "Acceptance of Necessity. GRSE emerged lowest bidder in May 2025 for five of eight. GSL takes three at the same unit price." },
      { when: "28 Oct 2026", text: "CCS approval for the eight-ship programme was reported on 30 Oct. Contemporary coverage said contracts with GRSE and GSL were expected shortly." },
      { when: "2 Nov 2026", text: "MoD signed contracts with GRSE and GSL for the eight ships. The reported combined value is ₹53,866.50 crore; a directly linked official release for the exact figure is still awaited." },
      { when: "Nov–Dec 2026 · reported", text: "GRSE began procurement for GE LM2500 gas turbines and the related main-support system. The reported 2029–33 engine-delivery window is a supplier-side planning indicator, not a published ship-delivery schedule." },
      { when: "Model", text: "Media reports put the first ship target at 2030. The full delivery schedule is not public; the bar beyond the first ship remains an estimate." },
    ],
    note: "Public descriptions cite a Navy-designed, multi-role corvette programme. Older estimates of displacement, systems and cost should not be treated as contract specifications. GRSE is expected to build five ships and GSL three.",
    sources: [
      { label: "X · Dr Ajayshree Singh Sambyal · contract report, 2 Nov 2026", url: "https://x.com/AjayshreeSamby3" },
      { label: "Indian Express · CCS approval and expected contracts, 30 Oct 2026", url: "https://indianexpress.com/article/india/indian-navy-next-generation-corvettes-project-approval-10943487/" },
      { label: "GRSE · L1 disclosure, 21 May 2025", url: "https://www.grse.in/corporate-announcement/files/Corp%20Ann_GRSE%20become%20L1%20for%20Next%20Generation%20Corvettes%20%28NGC%29%20Project.pdf" },
      { label: "IDRW · NGC LM2500 procurement report, Nov 2026", url: "https://idrw.org/grse-lm2500-gas-turbine-next-generation-corvette/" },
    ],
  },
  {
    id: "dbmrh",
    name: "DBMRH",
    domain: "air",
    count: "Naval IMRH · no production contract",
    stage: "Development",
    confidence: "model",
    window: "Mid-2030s, if IMRH holds",
    from: 2034,
    to: 2039,
    contingent: "The helicopter has to exist before a deck variant can be ordered in numbers.",
    phases: [
      { when: "What it is", text: "Deck-Based Multi-Role Helicopter. HAL’s naval derivative of the Indian Multi-Role Helicopter. The job is the Sea King gap, and later a homegrown deck helicopter beside the imported fleet." },
      { when: "Bridge", text: "Twenty-four MH-60R Romeos are the actual signed naval helicopter programme and are inducting now. They are not DBMRH. They are why the Navy is not empty-handed while this file stays in development." },
      { when: "Model", text: "No production contract, no delivery clause. A mid-2030s induction is only plausible if the IMRH airframe stays on its own development path. The bar is that assumption." },
    ],
    note: "Do not read a development project as a 2030s delivery the way Rafale Marine is a 2030s delivery.",
  },
  {
    id: "c295",
    name: "C295 MRMR",
    domain: "air",
    count: "9 aircraft cited",
    stage: "Requirement",
    confidence: "reported",
    window: "Late 2020s – early 2030s",
    from: 2029,
    to: 2033,
    contingent: "Nine airframes are a reported plan, not a delivery schedule you can hold someone to.",
    phases: [
      { when: "Feb 2026", text: "Naval News, writing up other naval aviation clearances, said the Navy will receive nine medium-range maritime reconnaissance aircraft on the Airbus–Tata C295, beside six further P-8Is that themselves only had Acceptance of Necessity." },
      { when: "Open", text: "A signed MRMR production schedule was not in that account. Coast Guard C295 multi-mission aircraft are a related but separate buy. IAF C295 transports are already in delivery and do not move this bar." },
    ],
    note: "The 2030s maritime-patrol picture in public writing is P-8I plus these nine, plus SeaGuardian from 2029. Only the P-8I fleet already in service is a fact on the ramp today.",
  },
  {
    id: "s5",
    name: "S5-class SSBN",
    domain: "subsurface",
    count: "4–6 planned · ~13,500 t",
    stage: "Reported in build",
    confidence: "reported",
    window: "First boats, late 2030s",
    from: 2035,
    to: 2040,
    contingent: "SSBN schedules are not published. Anything precise here is someone else’s leak.",
    phases: [
      { when: "Dec 2025", text: "Reporting that construction of the first two had begun at the Ship Building Centre, Visakhapatnam, and that four might commission by the late 2030s. That is a press claim, not a Navy milestone list." },
      { when: "Class", text: "Follow-on to the Arihant line. Public displacement around 13,500 tonnes. Four to six boats is the range in open tables. The last two Arihant-class hulls were themselves still expected across 2026–27, so the yard is not empty." },
    ],
    note: "The bar is the reported late-2030s commissioning band for the early boats. It will not get sharper from open sources, and it should not.",
  },
  {
    id: "p76",
    name: "P76",
    domain: "subsurface",
    count: "6 indigenous SSKs · ~3,000 t",
    stage: "Design",
    confidence: "model",
    window: "First boat, mid-2030s",
    from: 2034,
    to: 2040,
    contingent: "Held behind P75(I). If the German contract slips, this one slips with it.",
    phases: [
      { when: "Design", text: "Navy Submarine Design Group with the ATV project. Six conventional boats, the first submarine class meant to be Indian-designed rather than built from a foreign drawing. A May 2026 account put design completion at 2028." },
      { when: "Order", text: "Naval officials have said the boats get ordered after the TKMS deal is settled. Equipment orders from about 2028 are one published hope. A first boat in service near 2034 is another. Both assume the design locks and the money is still there." },
      { when: "Model", text: "Six boats across the rest of the decade only if the first one really is in the water by the mid-2030s. P75’s own history says not to budget on that." },
    ],
    note: "This is the line that makes P75(I) a bridge instead of another one-off. It is also the line most exposed to P75(I) consuming the decade’s submarine money.",
  },
  {
    id: "ufoss",
    name: "UFOSS",
    domain: "sensor",
    count: "Seabed acoustic array",
    stage: "Industry partner sought",
    confidence: "reported",
    window: "Fielding into the 2030s",
    from: 2028,
    to: 2035,
    contingent: "A sensor system, not a hull. No milestone dates have been published.",
    phases: [
      { when: "Jul 2026", text: "DRDO began looking for an industry partner for an Underwater Fiber Optic Sensing System. Role: fixed seabed surveillance, the Indian approach to a problem other navies answered with cable arrays." },
      { when: "Model", text: "Partner, trials, then a fielded array. Late-2020s trials and 2030s coverage is a reasonable reading and nothing more. There is no contract clock." },
    ],
    note: "Pairs with the uncrewed underwater layer. A fixed array and a 15-day HEAUV are different answers to the same shortage of crewed submarines.",
  },
  {
    id: "ngmv",
    name: "NGMV",
    domain: "surface",
    count: "6 missile vessels · CSL",
    stage: "Keel laid",
    confidence: "signed",
    window: "First ship Mar 2027",
    from: 2027,
    to: 2032,
    contingent: "On the yards tab already. Off the 23 September note. These are the strike ships before any P17B exists.",
    phases: [
      { when: "30 Mar 2023", text: "Contract with Cochin Shipyard for six ships, ₹9,805 crore. Eight BrahMos, a vertical-launch short-range surface-to-air battery, and waterjets. LM2500s are being built by HAL for the class." },
      { when: "18 Sep 2026", text: "Keel of yard 531 laid. Steel for the second ship was cut the day before. First delivery is scheduled for March 2027. The other five follow through the turn of the decade." },
    ],
    note: "Replaces the small missile-boat and old corvette role at a choke point. Not a frigate, and not a substitute for P17B.",
  },
  {
    id: "ngopv",
    name: "NGOPV",
    domain: "surface",
    count: "11 patrol vessels · GSL and GRSE",
    stage: "5 launched · construction continues",
    confidence: "signed",
    window: "Launching now · class into the early 2030s",
    from: 2026.5,
    to: 2031,
    contingent: "Five of the eleven hulls have been launched. Launch is not commissioning; the cited releases give no commissioning dates for these ships.",
    phases: [
      { when: "Contract", text: "Eleven Next Generation Offshore Patrol Vessels, about ₹9,781 crore, split between Goa Shipyard and GRSE. About 2,500 tonnes." },
      { when: "31 Mar 2026", text: "GSL launched Shachi (Yard 1280), the first NGOPV." },
      { when: "20 May–11 Aug 2026", text: "GRSE launched Sanghmitra (Yard 3039) on 20 May and Shruti (Yard 3037) on 11 Aug." },
      { when: "10–27 Oct 2026", text: "GRSE launched Shreyas (Yard 3040) on 10 Oct; GSL launched Srishti (Yard 1283) on 27 Oct. Five ships are now launched; the remaining six continue through construction." },
    ],
    note: "Presence, exclusive economic zone, and wartime escort of the unglamorous kind. The 2030s combatant list is incomplete without them only if someone is counting ships rather than brochures.",
    sources: [
      { label: "PIB · Shachi launched, 31 Mar 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247343&lang=2&reg=48" },
      { label: "PIB · Sanghmitra launched, 20 May 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2263508&lang=2&reg=3" },
      { label: "PIB · Shruti launched, 11 Aug 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2297905&lang=1&reg=3" },
      { label: "PIB · Shreyas launched, 10 Oct 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2321795&lang=1&reg=3" },
      { label: "PIB · Srishti launched, 27 Oct 2026", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2329197&lang=2&reg=48" },
    ],
  },
  {
    id: "cts",
    name: "Cadet training ships",
    domain: "surface",
    count: "3 · L&T · ~4,700 t",
    stage: "In build",
    confidence: "signed",
    window: "Late 2020s",
    from: 2027,
    to: 2030,
    contingent: "Signed and in steel. Not a combatant. Still a ship the Navy has to crew and berth.",
    phases: [
      { when: "Contract", text: "Cabinet approval for three cadet training ships from Larsen & Toubro, about ₹3,108 crore." },
      { when: "Now", text: "One launched, two keels laid. Open tables call the design the Krishna class." },
    ],
    note: "Training hulls. They do not move the escort count. They do occupy a yard and a commissioning calendar.",
  },
  {
    id: "mpv",
    name: "MPV · Samarthak class",
    domain: "surface",
    count: "2 vessels · L&T",
    stage: "One commissioned · one launched",
    confidence: "signed",
    window: "Utkarsh commissioning date unannounced",
    contingent: "Samarthak entered service on 16 October 2026. Sister ship Utkarsh was launched in January 2025; no commissioning date has been announced in the cited sources.",
    phases: [
      { when: "25 Mar 2022", text: "The Ministry of Defence signed an ₹887 crore contract with L&T for two Multi-Purpose Vessels. The original schedule said deliveries would begin in May 2025." },
      { when: "13 Jan 2025", text: "Utkarsh, the second vessel, was launched at L&T Kattupalli. Launch is not delivery or commissioning." },
      { when: "16 Oct 2026", text: "INS Samarthak was commissioned at Karwar as the first of the two contracted MPVs. Its public roles include surveillance, trials support, unmanned-system support, towing and HADR." },
    ],
    note: "A small, versatile support and trials class, separate from the five Fleet Support Ships (oil replenishment ships). No public commissioning window is available for Utkarsh, so the horizon shows it as undated.",
    sources: [
      { label: "Ministry of Defence · two-ship contract, 25 Mar 2022", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1809732&lang=2&reg=48" },
      { label: "Ministry of Defence · Utkarsh launch, 13 Jan 2025", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2092693&lang=2&reg=48" },
      { label: "Ministry of Defence · Samarthak commission, 16 Oct 2026", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2324581&lang=2&reg=48" },
    ],
  },
  {
    id: "fss",
    name: "Fleet support ships",
    domain: "surface",
    count: "5 oilers · HSL",
    stage: "First launched · five under construction",
    confidence: "signed",
    window: "2027–31",
    from: 2027,
    to: 2031,
    contingent: "FSS-1 has launched, while FSS-5 has had its keel laid. Launch is not commissioning; no revised delivery schedule was announced with these milestones.",
    phases: [
      { when: "Aug 2023", text: "Contract for five fleet support ships at Hindustan Shipyard. Deliveries are reported from 2027 through 2031." },
      { when: "6 Oct 2026", text: "FSS-1, named Surya, was launched at HSL. The keel of FSS-5 was laid on the same day. The other ships continue in construction; launch does not mean Surya has been commissioned." },
    ],
    note: "This is the logistics the 2030s surface list assumes and does not name. P17B, P15C and Rafale Marine all depend on someone else having ordered fuel.",
    sources: [
      { label: "PIB · Surya launch and FSS-5 keel laying, 6 Oct 2026", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2319481&lang=2&reg=48" },
    ],
  },
  {
    id: "mcmv",
    name: "MCMV",
    domain: "surface",
    count: "12 minehunters · ~2,800 t",
    stage: "AoN, no RFP",
    confidence: "model",
    window: "2030–37, if the file moves",
    from: 2030,
    to: 2037,
    contingent: "The last minesweeper was paid off in 2019. Acceptance of Necessity is not a ship.",
    phases: [
      { when: "2019", text: "The Pondicherry-class minehunters are gone. The Navy has had no dedicated mine countermeasure vessel since." },
      { when: "3 Jul 2025", text: "Defence Acquisition Council accepted the necessity. About ₹45,000 crore is the cited band. Twelve ships, about 87 metres and 2,800 tonnes, each meant to carry unmanned surface craft, AUVs and ROVs." },
      { when: "Still open", text: "No request for proposal, as of mid-2026 reporting. A published hope of deliveries from 2030 to 2037 only holds if a yard is actually chosen. The bar is that hope." },
    ],
    note: "The uncrewed mine kit on the other tab is what these ships are supposed to put in the water. Without the motherships it is a catalogue.",
  },
  {
    id: "ngsv",
    name: "Next-gen survey vessels",
    domain: "surface",
    count: "6 · CSL lowest bidder",
    stage: "Bid, not signed",
    confidence: "reported",
    window: "Early 2030s, if contracted",
    from: 2031,
    to: 2036,
    contingent: "The Sandhayak class is finished. This is the follow-on, and it is still a bid.",
    phases: [
      { when: "15 Sep 2023", text: "Acceptance of Necessity. The cleared figure was about ₹3,300 crore. Bids came in higher." },
      { when: "11 Feb 2026", text: "Cochin Shipyard reported as lowest bidder for six ships, near ₹6,000 crore, under L&T. That is not a signed build contract." },
      { when: "Model", text: "A contract in the next year or two and a survey ship’s shorter build would put the class in the early 2030s. No steel until that signature." },
    ],
    note: "Hydrography, not a combatant. Included because the previous survey class has already closed and this one has not opened.",
  },
  {
    id: "p18",
    name: "Project 18",
    domain: "surface",
    count: "Next-generation destroyer · 13,000–14,000 t reported",
    stage: "AoN reported · design reported ready",
    confidence: "reported",
    window: "Lead ship, late 2030s–early 2040s",
    from: 2038,
    to: 2043,
    contingent: "The Tribune identifies the unnamed naval platform in the PIB release as a next-generation destroyer above 10,000 tonnes. Subsequent specialist reporting describes a 13,000–14,000-tonne design and an RFP after further approvals. The ministry has not publicly named it P18 or published a delivery timeline; the bar remains a model.",
    phases: [
      { when: "26 Oct 2026", text: "DAC granted AoN for naval proposals. PIB named Active Offboard Decoy System and “other major Naval platforms” but did not identify the destroyer." },
      { when: "Reported detail", text: "The Tribune reports that one approved platform is an indigenously built next-generation destroyer displacing more than 10,000 tonnes. This is attributed reporting, not a named platform in the PIB release." },
      { when: "27 Oct 2026 · reported", text: "IDRW reports the Warship Design Bureau has completed the design and internal validation, with a final displacement around 13,000–14,000 tonnes. It expects further approvals in 18–24 months before an RFP; these are source claims, not official milestones." },
      { when: "2029–30 · model", text: "If the reported 18–24-month approval path holds, an RFP around 2028–29 and construction around 2030 are the working assumptions. Neither date is an official programme milestone." },
      { when: "Lead ship · model", text: "A 13,000–14,000-tonne lead destroyer built from roughly 2030 points to delivery or service in the late 2030s to early 2040s. The horizon is now 2038–43; it will move again if the RFP or construction dates slip." },
    ],
    note: "Project 18 / P18A is a working association in open-source discussion, not a designation confirmed in the PIB release. AoN is an in-principle approval, not a contract. The 2038–43 window is a construction-led model, not a published Navy schedule.",
    sources: [
      { label: "PIB · DAC approvals, 26 Oct 2026", url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2328486&lang=2&reg=48" },
      { label: "The Tribune · naval platform identified as next-generation destroyer, 26 Oct 2026", url: "https://www.tribuneindia.com/news/defence/army-artillery-drones-helicopters-and-more-centre-clears-rs-2-12-lakh-crore-deals-who-gets-what" },
      { label: "IDRW · P18 design and approval-path report, 27 Oct 2026", url: "https://idrw.org/project-18-navy-confirms-design-ready-clearance-expected-soon/" },
    ],
  },
  {
    id: "iac2",
    name: "IAC-2",
    domain: "surface",
    count: "Second indigenous carrier · not approved",
    stage: "No nod",
    confidence: "model",
    window: "Late 2030s only if approved now",
    from: 2037,
    to: 2043,
    contingent: "Cochin’s carrier line has been idle since Vikrant. No approval, no ship.",
    phases: [
      { when: "Now", text: "The second indigenous aircraft carrier has no government nod. CSL has said a repeat of a Vikrant-type ship is eight to ten years of building, and that the line cannot be kept waiting forever." },
      { when: "Model", text: "Construction starts three or four years after a nod, then eight or nine years to build. A signature in 2026 is a late-2030s carrier. A signature later is not. The bar is the optimistic case, and it is labelled as one." },
    ],
    note: "Rafale Marine is the air wing for the carrier India already has. IAC-2 is a different argument, and it has not started.",
  },
];

export type Hull = {
  programme: string;
  hull: string;
  yard: string;
  status: string;
  mark: string;
};

export const HULLS: Hull[] = [
  { programme: "P17A", hull: "INS Nilgiri", yard: "MDL", status: "Commissioned", mark: "15 Jan 2025" },
  { programme: "P17A", hull: "INS Udaygiri", yard: "MDL", status: "Commissioned", mark: "26 Aug 2025" },
  { programme: "P17A", hull: "INS Himgiri", yard: "GRSE", status: "Commissioned", mark: "26 Aug 2025" },
  { programme: "P17A", hull: "INS Taragiri", yard: "GRSE", status: "Commissioned", mark: "3 Apr 2026" },
  { programme: "P17A", hull: "INS Dunagiri", yard: "GRSE", status: "Commissioned", mark: "21 Jun 2026" },
  { programme: "P17A", hull: "INS Mahendragiri", yard: "MDL", status: "Commissioned", mark: "11 Jul 2026 · delivered 30 Apr" },
  { programme: "P17A", hull: "INS Vindhyagiri", yard: "GRSE", status: "Delivered · awaiting commissioning", mark: "27 Nov 2026 · seventh and final delivery" },
  { programme: "P15B", hull: "Visakhapatnam class, four ships", yard: "MDL", status: "Class complete", mark: "Surat closed the line in 2025" },
  { programme: "SVL", hull: "Sandhayak class, four ships", yard: "GRSE", status: "Class complete", mark: "Sanshodhak commissioned 21 Jun 2026" },
  { programme: "ASW-SWC", hull: "16 craft · Arnala 8 / Mahe 8", yard: "GRSE / CSL", status: "7 commissioned · 2 delivered · 7 in build", mark: "The fastest-moving new ASW surface line: seven craft are in service; Amini and Ashank were delivered in November 2026 and await commissioning." },
  { programme: "ASW-SWC · Arnala class", hull: "INS Arnala", yard: "GRSE / L&T · Kattupalli", status: "Commissioned", mark: "18 Jun 2025 · first Arnala-class craft." },
  { programme: "ASW-SWC · Arnala class", hull: "INS Androth", yard: "GRSE", status: "Commissioned", mark: "6 Oct 2025 · second Arnala-class craft." },
  { programme: "ASW-SWC · Arnala class", hull: "INS Anjadip", yard: "GRSE", status: "Commissioned", mark: "27 Feb 2026 · third Arnala-class craft." },
  { programme: "ASW-SWC · Arnala class", hull: "INS Agray", yard: "GRSE", status: "Commissioned", mark: "21 Jun 2026 · fourth Arnala-class craft." },
  { programme: "ASW-SWC · Arnala class", hull: "Amini", yard: "GRSE", status: "Delivered · awaiting commissioning", mark: "5 Nov 2026 · fifth GRSE delivery." },
  { programme: "ASW-SWC · Arnala class", hull: "Ashank", yard: "GRSE", status: "Delivered · awaiting commissioning", mark: "23 Nov 2026 · sixth GRSE delivery." },
  { programme: "ASW-SWC · Mahe class", hull: "INS Mahe", yard: "CSL · Kochi", status: "Commissioned", mark: "24 Nov 2025 · first Mahe-class craft." },
  { programme: "ASW-SWC · Mahe class", hull: "INS Malvan", yard: "CSL · Kochi", status: "Commissioned", mark: "22 Jul 2026 · second Mahe-class craft." },
  { programme: "ASW-SWC · Mahe class", hull: "INS Mangrol (P82)", yard: "CSL · Kochi", status: "Commissioned", mark: "12 Oct 2026 · third Mahe-class craft." },
  { programme: "NGMV", hull: "Six missile vessels", yard: "CSL", status: "Keel laid", mark: "Contract 30 Mar 2023, ₹9,805 cr. Keel of yard 531 laid 18 Sep 2026. First delivery scheduled Mar 2027." },
  { programme: "NGOPV", hull: "Eleven offshore patrol vessels", yard: "GSL / GRSE", status: "5 launched · in build", mark: "Shachi, Sanghmitra, Shruti, Shreyas and Srishti launched by 27 Oct 2026. Launch is not commissioning." },
  { programme: "CTS", hull: "Three cadet training ships", yard: "L&T", status: "In build", mark: "About ₹3,108 cr and 4,700 tonnes. One launched, two keels laid." },
  { programme: "MPV · Samarthak class", hull: "INS Samarthak", yard: "L&T · Kattupalli", status: "Commissioned", mark: "16 Oct 2026 · first of two vessels." },
  { programme: "MPV · Samarthak class", hull: "Utkarsh", yard: "L&T · Kattupalli", status: "Launched", mark: "13 Jan 2025 · commissioning date not announced." },
  { programme: "FSS", hull: "Five fleet support ships", yard: "HSL", status: "First launched · in build", mark: "Surya (FSS-1) launched and FSS-5 keel laid on 6 Oct 2026. Launch is not commissioning; delivery window remains reported as 2027–31." },
  { programme: "P75", hull: "Kalvari class, six boats", yard: "MDL", status: "Class complete", mark: "Vagsheer commissioned 15 Jan 2025. The reference case for P75(I)." },
];

export type Uncrewed = {
  name: string;
  stage: string;
  lines: { k: string; v: string }[];
  note: string;
};

export const UNCREWED: Uncrewed[] = [
  {
    name: "XLUUV",
    stage: "Plate cut",
    lines: [
      { k: "Clearance", v: "₹2,500 cr, Make-I, Sep 2024. Twelve units in the requirement." },
      { k: "Your figure", v: "20 tonnes, 30–45 days, ASW / ASuW / MCM, induction end of 2027." },
      { k: "Yard", v: "Jalkapi, Krishna Defence, Halol. Plate cut 10 Jun 2025." },
      { k: "Other sketch", v: "Trade writing still describes a much larger boat, tens of metres and up to about 100 tonnes. Not obviously the same object." },
    ],
    note: "End-2027 fits a prototype better than an operational twelve. A strike variant is talk, not a contract.",
  },
  {
    name: "HEAUV",
    stage: "Trials",
    lines: [
      { k: "Who", v: "NSTL with Cochin Shipyard. Requirement cited up to twenty." },
      { k: "Boat", v: "About 10 m by 1 m. 15 days at 3 knots. 8 knots max. About 300 m." },
      { k: "Job", v: "Forward- and side-looking sonar. Persistent track, shared to other HEAUVs and to ships." },
      { k: "Trials", v: "Surface run Mar 2024. Lake run Mar 2025. No production contract for the twenty." },
    ],
    note: "Closest uncrewed underwater system to an induction decision. Still a trial, not a fleet.",
  },
  {
    name: "Matangi USV",
    stage: "Delivering",
    lines: [
      { k: "Contract", v: "Twelve weaponised autonomous boats. Sagar Defence with WESEE. 8 Jan 2023." },
      { k: "Proof", v: "850 nautical miles, Mumbai to Tuticorin, autonomous, 2024." },
      { k: "Delivery", v: "First two left Pune on 30 Jan 2026 for the west coast." },
      { k: "Fit", v: "12.7 mm. Fitted for missiles and loitering munitions, not fitted with them." },
    ],
    note: "The only uncrewed line on this page that has left the factory in numbers.",
  },
  {
    name: "MCM set",
    stage: "Requirement",
    lines: [
      { k: "MCMV", v: "Twelve motherships. DAC nod Jul 2025. About ₹44,000 cr is the cited band. Not a yard contract." },
      { k: "Suites", v: "Twelve unmanned mine-countermeasure sets — CASCADE craft, an AUV, an ROV — to work from those motherships." },
      { k: "ASW craft", v: "A separate ask of about twenty CASCADE-type boats, 15–25 m, with a thin-line sonar and torpedo tubes." },
      { k: "CASC", v: "Compact Autonomous Surface Craft cleared by the DAC on 5 Aug 2025." },
    ],
    note: "BEL and WESEE have already run an autonomy suite on an in-service fast interceptor. That is software on a crewed hull, not this class.",
  },
];

export const HORIZON_START = 2026;
export const HORIZON_END = 2048;
export const NOTE_COUNT = 13;
