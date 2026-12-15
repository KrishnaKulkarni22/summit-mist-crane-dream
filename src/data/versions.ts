export type SiteVersion = {
  version: string;
  date: string;
  title: string;
  changes: string[];
  sources?: { label: string; url: string }[];
};

export const SITE_VERSIONS: SiteVersion[] = [
  {
    version: "1.8",
    date: "15 December 2026",
    title: "ASW shallow-water craft measured",
    changes: [
      "Replaced the broad ASW-SWC yard summary with a 16-craft split: seven commissioned, two delivered awaiting commissioning, and seven still in build.",
      "Added individual rows for the seven commissioned Arnala- and Mahe-class craft, plus Amini and Ashank, both delivered in November.",
    ],
    sources: [
      { label: "PIB · INS Anjadip commissioned, 27 Feb 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2233666&lang=2&reg=48" },
      { label: "PIB · INS Agray commissioned, 21 Jun 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2276104&lang=1&reg=3" },
      { label: "PIB · INS Malvan commissioned, 22 Jul 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287788&lang=2&reg=48" },
      { label: "PIB · INS Mangrol commissioned, 12 Oct 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2322494&lang=1&reg=3" },
      { label: "Indian Navy · Amini delivery, 5 Nov 2026", url: "https://indiannavy.gov.in/content/indigenous-anti-submarine-warfare-shallow-watercraft-asw-swc-built-garden-reach" },
      { label: "Indian Navy · Ashank delivery, 23 Nov 2026", url: "https://indiannavy.gov.in/content/delivery-anti-submarine-warfare-shallow-water-craft-ashank-yard-3036" },
    ],
  },
  {
    version: "1.7",
    date: "15 December 2026",
    title: "P17B UNICORN mast reporting",
    changes: [
      "Added the reported UNICORN integrated-mast path to P17B, while distinguishing the Navy’s proposed eight-mast case from a confirmed ship-fit contract.",
      "The seven P17B frigates are recorded as likely first recipients in reporting; the eighth mast may be a test or reserve system.",
    ],
    sources: [
      { label: "Naval News · UNICORN mast report, Dec 2026", url: "https://www.navalnews.com/news-naval/2026/12/indian-navy-unicorn-masts-rules-out-mogami-frigates" },
      { label: "PIB · India–Japan UNICORN co-development MoI, 15 Nov 2024", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073843&lang=2&reg=48" },
    ],
  },
  {
    version: "1.6",
    date: "15 December 2026",
    title: "Project 18 construction-led forecast",
    changes: [
      "Moved the Project 18 lead-ship horizon from a mid-2040s service band to 2038–43, reflecting a modelled construction start around 2030.",
      "Kept the date explicitly modelled: the reported approval path and RFP timing have not been confirmed by an official programme schedule.",
    ],
    sources: [
      { label: "IDRW · P18 design and approval-path report, 27 Oct 2026", url: "https://idrw.org/project-18-navy-confirms-design-ready-clearance-expected-soon/" },
    ],
  },
  {
    version: "1.5",
    date: "15 December 2026",
    title: "December programme update",
    changes: [
      "Recorded completion of all seven P17A deliveries. Six are commissioned; Vindhyagiri was delivered on 27 November and awaits commissioning.",
      "Moved P17B from bids awaited to reported final bidding, while retaining its delivery range as a model until award.",
      "Added reported Project 18 design and approval-path detail, including the 13,000–14,000-tonne source claim.",
      "Added the reported NGC LM2500 procurement and its supplier-side 2029–33 planning window; it is not a ship-delivery schedule.",
      "Recorded the reported status of two Project 77 SSNs in construction and added the unapproved, reported six-boat Arihant-derived SSGN concept.",
    ],
    sources: [
      { label: "PIB · final P17A delivery, 27 Nov 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2342700&lang=1&reg=3" },
      { label: "ETDefence · P17B final bidding, 26 Nov 2026", url: "https://defence.economictimes.indiatimes.com/news/military-systems/indian-navy-advances-7-stealth-frigate-plan-to-final-bids/136185308?frmsrc=amp_news" },
      { label: "IDRW · P18 design and approval path, 27 Oct 2026", url: "https://idrw.org/project-18-navy-confirms-design-ready-clearance-expected-soon/" },
      { label: "IDRW · NGC LM2500 procurement, Nov 2026", url: "https://idrw.org/grse-lm2500-gas-turbine-next-generation-corvette/" },
      { label: "IDRW · Arihant-derived SSGN report, 12 Dec 2026", url: "https://idrw.org/indian-navy-six-arihant-derived-ssgn-submarines-ssn-programme/" },
    ],
  },
  {
    version: "1.4",
    date: "2 November 2026",
    title: "Programme status updates",
    changes: [
      "Updated NGC to show the contracts as signed and recorded the reported 2030 first-ship target; the destroyer AoN remains attributed reporting, with its designation and timeline unconfirmed.",
      "Updated the 11-ship NGOPV programme to five launched vessels: Shachi, Sanghmitra, Shruti, Shreyas and Srishti. Launch is not commissioning.",
      "Updated Fleet Support Ships with Surya's launch and FSS-5's keel laying on 6 October; launch is not commissioning.",
      "Added INS Mangrol as a commissioned Mahe-class ASW shallow-water craft and refreshed the shipyard summary.",
    ],
    sources: [
      { label: "X · Dr Ajayshree Singh Sambyal · NGC contract report, 2 Nov 2026", url: "https://x.com/AjayshreeSamby3" },
      { label: "PIB · DAC approvals, 26 Oct 2026", url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2328486&lang=2&reg=48" },
      { label: "The Tribune · next-generation destroyer report, 26 Oct 2026", url: "https://www.tribuneindia.com/news/defence/army-artillery-drones-helicopters-and-more-centre-clears-rs-2-12-lakh-crore-deals-who-gets-what" },
      { label: "Indian Express · CCS approval for eight NGCs, 30 Oct 2026", url: "https://indianexpress.com/article/india/indian-navy-next-generation-corvettes-project-approval-10943487/" },
      { label: "PIB · Shachi launched, 31 Mar 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247343&lang=2&reg=48" },
      { label: "PIB · Sanghmitra launched, 20 May 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2263508&lang=2&reg=3" },
      { label: "PIB · Shruti launched, 11 Aug 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2297905&lang=1&reg=3" },
      { label: "PIB · Shreyas launched, 10 Oct 2026", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2321795&lang=1&reg=3" },
      { label: "PIB · Srishti launched, 27 Oct 2026", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2329197&lang=2&reg=48" },
      { label: "PIB · Surya launch and FSS-5 keel laying, 6 Oct 2026", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2319481&lang=2&reg=48" },
      { label: "PIB · INS Mangrol commissioned, 12 Oct 2026", url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2322494&lang=2&reg=48" },
    ],
  },
  {
    version: "1.3",
    date: "19 October 2026",
    title: "Public version history and creator link",
    changes: [
      "Added this source-linked history of published tracker snapshots.",
      "Linked the ExiledSeraph credit to @ExiledSeraph6 on X.",
    ],
  },
  {
    version: "1.2",
    date: "19 October 2026",
    title: "LPD and frigate RFPs",
    changes: [
      "Updated the four-ship LPD programme to RFP issued, with bids awaited.",
      "Recorded the Navy’s confirmation that the next-generation frigate RFP is out and responses are awaited.",
      "Kept both delivery ranges labelled as projections; no contract schedule has been published.",
    ],
    sources: [
      {
        label: "Business Standard · VCNS briefing, 19 Oct 2026",
        url: "https://www.business-standard.com/amp/external-affairs-defence-security/news/naval-platforms-worth-2-41-trn-accorded-aon-rfp-out-for-four-lpds-vcns-126101900918_1.html",
      },
    ],
  },
  {
    version: "1.1",
    date: "17 October 2026",
    title: "Submarine and MPV updates",
    changes: [
      "Added the proposal for three additional Scorpene submarines, with CCS approval and delivery timing still unconfirmed.",
      "Added the two-ship Samarthak-class MPV programme: Samarthak commissioned and Utkarsh launched, with no public commissioning date for Utkarsh.",
    ],
    sources: [
      {
        label: "Hindustan Times · Scorpene proposal, 13 Oct 2026",
        url: "https://www.hindustantimes.com/india-news/indian-navy-scorpene-kalvari-class-three-more-submarines-proposal-modi-government-rs-33000-crore-indian-ocean-101791851908321.html",
      },
      {
        label: "Ministry of Defence · INS Samarthak commissioned, 16 Oct 2026",
        url: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2324581&lang=2&reg=48",
      },
    ],
  },
  {
    version: "1.0",
    date: "28 September 2026",
    title: "First public release",
    changes: [
      "Published the initial 2030s programme slate with estimated timelines, status confidence labels, and source notes.",
      "Introduced the independent project credit for ExiledSeraph.",
    ],
  },
];
