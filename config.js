const EVENT = {
 "name": "Agents 2027",
 "draft": false,
 "start": "2027-02-10T12:00:00-05:00",
 "minutes": 270,
 "url": "https://agents2027.com/",
 "luma": "https://luma.com/g085ep12",
 "signupUrl": "https://script.google.com/macros/s/AKfycbwiQXaTOq1tyHBP-MZFCE0sTE8wP5sxpErFoazuoi3R_OUfiXC7hoalJVocoR3oEdTQlw/exec",
 "labels": true
};
const PANELS = [
 {
  "at": 10,
  "len": 30,
  "title": "Agents and customers",
  "text": "Companies already use agents to answer customers, sell to them and walk them through forms. What works, what customers think of it, and when a person should step in.",
  "host": "michael",
  "ask": [
   "Who owns customer support by 2030: the AI labs or startups?",
   "Is per-seat pricing dead?",
   "Which support jobs are gone in three years, and which ones pay more?"
  ],
  "reveal": "2027-01-12",
  "seats": [
   {
    "b": "yc"
   },
   {
    "b": "a16z"
   },
   {
    "b": "yc"
   },
   {
    "b": "a16z"
   }
  ]
 },
 {
  "at": 45,
  "len": 30,
  "title": "Voice, text and phone",
  "text": "More agents now pick up the phone and reply by text. How to make them sound right, answer fast and know when to stop talking.",
  "host": "connor",
  "ask": [
   "In five years, do we talk to agents or text them?",
   "Does voice AI end up a commodity?",
   "Will anyone still care if they’re talking to an AI?"
  ],
  "reveal": "2027-01-14",
  "seats": [
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   }
  ]
 },
 {
  "at": 80,
  "len": 30,
  "title": "Agents that pay",
  "text": "Agents can now book, buy and send money. Who sets the limits, who is responsible when it goes wrong, and what shops need to change.",
  "host": "martin",
  "ask": [
   "Will agents run on stablecoins, or is that crypto looking for a use?",
   "What year do agents buy more online than people do?",
   "When an agent buys the wrong thing, who should pay for it?"
  ],
  "reveal": "2027-01-19",
  "seats": [
   {
    "b": "yc"
   },
   {},
   {
    "b": "yc"
   },
   {}
  ]
 },
 {
  "at": 125,
  "len": 30,
  "title": "Agents on the web",
  "text": "Most websites were built for people. How agents browse, sign in and finish a job on them, and what the web looks like when they do.",
  "host": "nizar",
  "ask": [
   "Are browser agents the future or a dead end?",
   "Does the open web survive agents?",
   "Who wins the agent people use every day: OpenAI, Google, Apple or a startup?"
  ],
  "reveal": "2027-01-21",
  "seats": [
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   }
  ]
 },
 {
  "at": 160,
  "len": 30,
  "title": "Memory and context",
  "text": "A good agent remembers the customer and knows the company. What it should keep, what it should forget, and how to stop it getting facts wrong.",
  "host": "adam",
  "ask": [
   "Is RAG dead?",
   "Does memory become a big company or just a feature?",
   "In five years, who owns your agent’s memory: you, your employer or the model provider?"
  ],
  "reveal": "2027-01-26",
  "seats": [
   {},
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   }
  ]
 },
 {
  "at": 195,
  "len": 30,
  "title": "Safety and testing",
  "text": "How to test an agent before customers meet it, limit what it can do, and notice when something changes.",
  "host": "nizar",
  "ask": [
   "Do better models make evals pointless?",
   "What year do agents stop needing a person to approve their work?",
   "Who fixes agent safety: the labs, startups or regulators?"
  ],
  "reveal": "2027-01-28",
  "seats": [
   {
    "b": "a16z"
   },
   {
    "b": "yc"
   },
   {
    "b": "yc"
   },
   {
    "b": "a16z"
   }
  ]
 }
];
const OTHER = [
 {
  "at": 0,
  "len": 10,
  "title": "Opening",
  "text": "Welcome, and what to expect from the day."
 },
 {
  "at": 110,
  "len": 15,
  "title": "Break"
 },
 {
  "at": 230,
  "len": 30,
  "title": "Build an agent",
  "text": "A live session from the Orchid team. Make an agent and text it from your own phone."
 },
 {
  "at": 260,
  "len": 10,
  "title": "Closing"
 }
];
const TIERS = [
 {
  "t": "Lead sponsor",
  "d": "One company.",
  "l": [
   "Your logo on the site, every ticket and the live stream",
   "Two minutes in the opening",
   "A seat on a panel that fits"
  ]
 },
 {
  "t": "Panel sponsor",
  "d": "One company for each panel.",
  "l": [
   "Your logo beside the panel, on the site and on screen",
   "An introduction from the host",
   "Your logo on that panel’s video clips"
  ]
 },
 {
  "t": "Community sponsor",
  "d": "For companies that invite their own audience.",
  "l": [
   "Your logo on the site",
   "Your own invitation link and share card",
   "A thank you in the closing"
  ]
 }
];
const FAQ = [
 [
  "Is it free?",
  "Yes. Every ticket is free."
 ],
 [
  "Where does it happen?",
  "Online. We’ll email the link to everyone with a ticket before the day."
 ],
 [
  "Do I have to stay for the whole thing?",
  "No. Each panel is 30 minutes, so you can join for the ones you want."
 ],
 [
  "Can I ask the panel a question?",
  "Yes. Each panel takes questions from people watching. Send yours while it’s on, and the moderator picks."
 ],
 [
  "Will it be recorded?",
  "Yes. Everyone with a ticket gets the recordings."
 ],
 [
  "Can I bring my team?",
  "Yes. Send them the Luma page, and each person registers for free."
 ],
 [
  "How do I speak?",
  "Tell us which panel fits and what you’d bring to it. The link is at the bottom of the page."
 ]
];
const PROOF = [
 {
  "n": "30M+",
  "t": "views on Orchid’s launch film"
 },
 {
  "n": "1,000+",
  "t": "conference meetings briefed for Vet Intel Co."
 },
 {
  "n": "2×",
  "t": "Veeza AI’s revenue since moving to us"
 },
 {
  "n": "30 min",
  "t": "from setup to a qualified call at Arc"
 }
];
const LOGOS = [
 [
  "Hyperspell",
  "hyperspell.svg",
  6.34065934065934
 ],
 [
  "Coverdash",
  "coverdash.svg",
  6.041666666666667
 ],
 [
  "Supermemory",
  "supermemory.svg",
  7.916666666666667
 ],
 [
  "Clouted",
  "clouted.svg",
  6.382978723404255
 ],
 [
  "Units",
  "units.png",
  3.558333333333333
 ],
 [
  "Vet Intel Co.",
  "vet-intel.svg",
  4.285714285714286
 ],
 [
  "Audubon Schools",
  "audubon-schools.png",
  4.814285714285714
 ],
 [
  "Agentcard",
  "agentcard.svg",
  5.660377358490566
 ],
 [
  "Veeza",
  "veeza.png",
  0.9791666666666666
 ]
];
const TEAM = [
 [
  "Nizar Abi Zaher",
  "CEO, Orchid",
  "nizar",
  "Former Cal.com engineer. Turned down an acquisition offer to join Y Combinator.",
  "nizzyabi"
 ],
 [
  "Adam Wazzan",
  "Co-founder & CTO, Orchid",
  "adam",
  "Senior engineer. Built at Gala Games, a platform with 50,000+ people online at once.",
  "ajxb"
 ],
 [
  "Connor Rose",
  "Head of Growth & Marketing",
  "connor",
  "Founded IRLY, acquired in 2026. 100M+ views across launches and campaigns.",
  ""
 ],
 [
  "Martin McCastle",
  "Growth",
  "martin",
  "Previously at Checkout.com, Grafana Labs and Tesla Autopilot.",
  "martinmccastle"
 ],
 [
  "Michael McBride",
  "Head of Sales",
  "michael",
  "Previously at DoorDash and Okta.",
  "michaelmcbridebusiness"
 ]
];